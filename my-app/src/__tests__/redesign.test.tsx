import "@testing-library/jest-dom/vitest";
import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import api from "../api";
import { account } from "../appwrite";
import { useAuth } from "../AuthContext";
import LoginSignup from "../LoginSignup/LoginSignup";
import ResetPassword from "../Layout/ResetPassword";
import ChapterLayout from "../Layout/ChapterLayout";
import Homepage from "../Layout/homepage";
import AllNovels from "../Layout/AllNovels";
import EditProfileLayout from "../Layout/EditProfileLayout";
import AdvSearchResultLayout from "../Layout/AdvSearchResultLayout";
import OvrLayForm from "../template/OvrLayForm";
import NovelDescription from "../template/NovelDescription";
import Slider from "../template/Slider";
import { setStoredAuth } from "../storage";

vi.mock("../api", () => ({ default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }));
vi.mock("../appwrite", () => ({ account: { createRecovery: vi.fn(), updateRecovery: vi.fn() } }));
vi.mock("../AuthContext", () => ({ useAuth: vi.fn() }));

const get = vi.mocked(api.get);
const post = vi.mocked(api.post);
const remove = vi.mocked(api.delete);
const login = vi.fn();
const register = vi.fn();
const envelope = (data: unknown, status = 200) => ({ data: { data }, status });
const book = { novelId: "7", novelName: "A long novel title", imageLink: "/Assets/img1.jpg", intro: "A story.", action: true };
const scroll = vi.fn();
function defer<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}
function route(element: React.ReactNode, path = "/", entry = path) {
  return render(<MemoryRouter initialEntries={[entry]}><Routes>
    <Route path={path} element={element} />
    {path !== "/" && <Route path="/" element={<h1>Home</h1>} />}
    {path !== "/login" && <Route path="/login" element={<h1>Login destination</h1>} />}
  </Routes></MemoryRouter>);
}
function fill(id: string, value: string) {
  fireEvent.change(document.getElementById(id)!, { target: { value } });
}
function submit(id: string) {
  fireEvent.submit(document.getElementById(id)!.closest("form")!);
}
beforeEach(() => {
  vi.resetAllMocks();
  localStorage.clear();
  setStoredAuth({ user_id: 99, access: "appwrite-session" }, "Demo reader");
  vi.mocked(useAuth).mockReturnValue({ isAuthenticated: false, isLoading: false, login, register, logout: vi.fn() });
  get.mockResolvedValue(envelope([]));
  post.mockResolvedValue(envelope([]));
  vi.stubGlobal("scrollTo", scroll);
  vi.stubGlobal("matchMedia", vi.fn((query: string) => ({
    matches: false, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  })));
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  window.history.replaceState({}, "", "/");
});

describe("account forms (no real Appwrite or API calls)", () => {
  it("validates sign-in, disables submission while pending, then shows failure", async () => {
    const pending = defer<boolean>();
    login.mockReturnValue(pending.promise);
    route(<LoginSignup />, "/login");
    submit("login-email");
    expect(screen.getByRole("alert")).toHaveTextContent("Please fill in");
    fill("login-email", "reader@example.test");
    fill("login-password", "password123");
    submit("login-email");
    expect(screen.getByRole("button", { name: /Signing in/ })).toBeDisabled();
    expect(login).toHaveBeenCalledWith("reader@example.test", "password123");
    await act(async () => pending.resolve(false));
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid credentials");
  });
  it("validates registration, preserves role limitation and handles pending/failure", async () => {
    const pending = defer<boolean>();
    register.mockReturnValue(pending.promise);
    route(<LoginSignup />, "/login");
    fireEvent.click(document.getElementById("register")!);
    submit("signup-name");
    expect(screen.getByRole("alert")).toHaveTextContent("Please fill in");
    fill("signup-name", "Reader"); fill("signup-email", "reader@example.test"); fill("signup-password", "password123");
    expect(screen.getByText(/save your role/)).toBeInTheDocument();
    submit("signup-name");
    expect(screen.getByRole("button", { name: /Creating account/ })).toBeDisabled();
    expect(register).toHaveBeenCalledWith("reader@example.test", "password123", "Reader");
    await act(async () => pending.resolve(false));
    expect(screen.getByRole("alert")).toHaveTextContent("Registration failed");
  });
  it("validates recovery and sends only through the mocked SDK, with success and failure", async () => {
    route(<LoginSignup />, "/login");
    fireEvent.click(screen.getByText("Forgot your password?"));
    submit("forgot-email");
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter");
    fill("forgot-email", "reader@example.test");
    const pending = defer<any>();
    vi.mocked(account.createRecovery).mockReturnValue(pending.promise);
    submit("forgot-email");
    expect(screen.getByRole("button", { name: "Sending..." })).toBeDisabled();
    await act(async () => pending.reject(new Error("Offline")));
    expect(screen.getByRole("alert")).toHaveTextContent("Offline");
    vi.mocked(account.createRecovery).mockResolvedValue({} as any);
    submit("forgot-email");
    expect(await screen.findByRole("status")).toHaveTextContent("Recovery email sent");
    expect(account.createRecovery).toHaveBeenLastCalledWith({ email: "reader@example.test", url: window.location.origin + "/reset-password" });
  });
  it("validates reset fields, mismatch, short password and missing token", () => {
    route(<ResetPassword />, "/reset-password");
    submit("new-password");
    expect(screen.getByRole("alert")).toHaveTextContent("Please fill in");
    fill("new-password", "abc"); fill("confirm-password", "def"); submit("new-password");
    expect(screen.getByRole("alert")).toHaveTextContent("Passwords do not match");
    fill("confirm-password", "abc"); submit("new-password");
    expect(screen.getByRole("alert")).toHaveTextContent("at least 8");
    fill("new-password", "password123"); fill("confirm-password", "password123"); submit("new-password");
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid or expired");
    expect(account.updateRecovery).not.toHaveBeenCalled();
  });
  it("handles a mocked reset rejection and success", async () => {
    window.history.replaceState({}, "", "/reset-password?userId=fake&secret=fake");
    route(<ResetPassword />, "/reset-password");
    fill("new-password", "password123"); fill("confirm-password", "password123");
    const pending = defer<any>();
    vi.mocked(account.updateRecovery).mockReturnValue(pending.promise);
    submit("new-password");
    expect(screen.getByRole("button", { name: "Resetting..." })).toBeDisabled();
    await act(async () => pending.reject(new Error("Expired")));
    expect(screen.getByRole("alert")).toHaveTextContent("Expired");
    vi.mocked(account.updateRecovery).mockResolvedValue({} as any);
    submit("new-password");
    expect(await screen.findByRole("status")).toHaveTextContent("Password reset successfully");
    expect(account.updateRecovery).toHaveBeenLastCalledWith({ userId: "fake", secret: "fake", password: "password123" });
  });
  it("keeps unsupported profile updates disabled", () => {
    route(<EditProfileLayout />);
    expect(screen.getByRole("heading", { name: "Edit Profile" })).toBeVisible();
    expect(screen.getByLabelText("Username")).toHaveValue("Demo reader");
    expect(screen.getByRole("button", { name: "Update Profile" })).toBeDisabled();
    expect(screen.getByLabelText("New password")).toBeDisabled();
    expect(post).not.toHaveBeenCalled();
  });
});

describe("catalog and reader", () => {
  it("sends only selected genres for a genre-only search from the filter", async () => {
    get.mockResolvedValue(envelope([book]));
    const onClose = vi.fn();
    render(<MemoryRouter><Routes><Route path="/" element={<OvrLayForm onClose={onClose} />} />
      <Route path="/search/advanced" element={<AdvSearchResultLayout />} /></Routes></MemoryRouter>);
    fireEvent.click(screen.getByRole("checkbox", { name: "Action" }));
    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    await screen.findByRole("heading", { name: "Advanced Search Results" });
    await waitFor(() => expect(get).toHaveBeenCalledWith("/api/novels/advanced_search?action=true"));
    expect(await screen.findByRole("link", { name: "Read A long novel title" })).toBeVisible();
    expect(onClose).toHaveBeenCalledOnce();
  });
  it("loads the full catalog without changing account data", async () => {
    get.mockResolvedValue(envelope([book]));
    route(<AllNovels />);
    expect(await screen.findByRole("link", { name: "Read A long novel title" })).toBeVisible();
    expect(get).toHaveBeenCalledWith("/api/novels");
    expect(post).not.toHaveBeenCalled();
  });
  it("navigates first, middle, last and returns to chapter list; supports legacy chapter rank", async () => {
    get.mockImplementation(async (url) => {
      if (url.includes("chapter_rank")) {
        const rank = url.endsWith("=1") ? "First" : url.endsWith("=4") ? "Last" : "Middle";
        return envelope(url.endsWith("=2") ? { chapter: rank } : { rank });
      }
      if (url.includes("contents")) {
        const n = url.split("=").at(-1);
        return envelope([{ descriptId: n, novelId: "7", chapterTitle: "Chapter " + n, chapterText: "Text for " + n }]);
      }
      return envelope(book);
    });
    render(<MemoryRouter initialEntries={["/novel/7/chapter/1"]}><Routes>
      <Route path="/novel/:novel_id/chapter/:cpt_no" element={<ChapterLayout />} />
      <Route path="/novel/:id" element={<h1>Chapter list</h1>} />
    </Routes></MemoryRouter>);
    await screen.findByRole("heading", { name: "Chapter 1" });
    expect(screen.queryByRole("button", { name: "Previous" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await screen.findByRole("heading", { name: "Chapter 2" });
    expect(screen.getByRole("button", { name: "Previous" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await screen.findByRole("heading", { name: "Chapter 3" });
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await screen.findByRole("heading", { name: "Chapter 4" });
    expect(screen.queryByRole("button", { name: "Next" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    await screen.findByRole("heading", { name: "Chapter 3" });
    expect(scroll).toHaveBeenCalledWith(0, 0);
    expect(post).toHaveBeenCalledWith("/api/user_history", { novelId: "7", chapterNo: 4 });
    expect(get).toHaveBeenCalledWith("/api/update_novel/read_count_update?novel_id=7");
    fireEvent.click(screen.getByRole("button", { name: "Back to chapters" }));
    expect(screen.getByRole("heading", { name: "Chapter list" })).toBeVisible();
  });
  it("resumes the history chapter from the home page", async () => {
    get.mockImplementation(async (url) => envelope(url === "/api/history/get_history" ? [{ novelId: "7", chapterNo: 3 }] : url === "/api/novels/7" ? book : []));
    route(<Homepage />);
    const resume = await screen.findByRole("link", { name: "Resume chapter 3" });
    expect(resume).toHaveAttribute("href", "/novel/7/chapter/3");
  });
});

describe("library and slider", () => {
  it("saves then removes using the returned bookmark id and converts ratings", async () => {
    let saved = false;
    get.mockImplementation(async (url) => envelope(url.includes("avgrate") ? { averageRating: 4 } : saved ? [{ bookmarkId: 20 }] : []));
    post.mockImplementation(async (url, data) => {
      if (url === "/api/bookmarks") { saved = true; return envelope({}, 201); }
      return envelope(url.includes("parameter=2") ? { userRating: (data as any).userRating } : { userRating: 0 });
    });
    remove.mockImplementation(async () => { saved = false; return envelope({}); });
    route(<NovelDescription image="/Assets/img1.jpg" title="Novel" description="Synopsis." status={0} author="Author" />, "/novel/:id", "/novel/7");
    const save = screen.getByRole("button", { name: "Bookmark this novel" });
    await waitFor(() => expect(save).toBeEnabled());
    fireEvent.click(save);
    const del = await screen.findByRole("button", { name: "Remove bookmark" });
    expect(del).toHaveAttribute("aria-pressed", "true");
    expect(post).toHaveBeenCalledWith("/api/bookmarks", { novelId: "7", chapterNo: 1 });
    fireEvent.click(del);
    await screen.findByRole("button", { name: "Bookmark this novel" });
    expect(remove).toHaveBeenCalledWith("/api/bookmarks/20");
    expect(screen.getByText("8.0 / 10")).toBeVisible();
    fireEvent.click(screen.getByRole("radio", { name: "10 out of 10" }));
    await waitFor(() => expect(screen.getByRole("radio", { name: "10 out of 10" })).toBeChecked());
    expect(post).toHaveBeenCalledWith("/api/rating/user_rating?parameter=2", { novelId: "7", userRating: 5 });
  });
  it("selects thumbnails and pauses/resumes with focus and manual controls", async () => {
    get.mockResolvedValue(envelope([book, { ...book, novelId: "8", novelName: "Second title" }]));
    route(<Slider />);
    const group = await screen.findByRole("group", { name: "Trending novels" });
    const first = within(group).getByRole("button", { name: "Show slide 1: A long novel title" });
    const second = within(group).getByRole("button", { name: "Show slide 2: Second title" });
    expect(first).toHaveAttribute("aria-current", "true");
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-current", "true");
    expect(within(group).getByRole("link", { name: "Read Second title" })).toBeVisible();
    fireEvent.click(within(group).getByRole("button", { name: "Pause slideshow" }));
    expect(within(group).getByRole("button", { name: "Resume slideshow" })).toBeVisible();
    fireEvent.click(within(group).getByRole("button", { name: "Resume slideshow" }));
    fireEvent.click(within(group).getByRole("button", { name: "Previous slide" }));
    expect(first).toHaveAttribute("aria-current", "true");
  });
  it("honors reduced motion and retains manual navigation", async () => {
    vi.stubGlobal("matchMedia", vi.fn((query: string) => ({ matches: true, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
    get.mockResolvedValue(envelope([book, { ...book, novelId: "8", novelName: "Second title" }]));
    route(<Slider />);
    await screen.findByRole("group", { name: "Trending novels" });
    expect(screen.queryByRole("button", { name: "Pause slideshow" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByRole("link", { name: "Read Second title" })).toBeVisible();
  });
});


describe("autoplay timing", () => {
  it("advances after 8.5 seconds, pauses for hover and keyboard focus, and resumes when clear", async () => {
    vi.useFakeTimers();
    get.mockResolvedValue(envelope([book, { ...book, novelId: "8", novelName: "Second title" }]));
    route(<Slider />);
    await act(async () => {});
    const group = screen.getByRole("group", { name: "Trending novels" });
    const active = () => group.querySelector(".thumbnail button[aria-current=true]")?.getAttribute("aria-label");
    const tick = () => act(() => vi.advanceTimersByTime(8500));
    expect(active()).toMatch(/slide 1/);
    tick();
    expect(active()).toMatch(/slide 2/);
    fireEvent.mouseEnter(group); tick();
    expect(active()).toMatch(/slide 2/);
    fireEvent.mouseLeave(group);
    fireEvent.focus(within(group).getByRole("button", { name: "Next slide" }));
    tick();
    expect(active()).toMatch(/slide 2/);
    fireEvent.blur(within(group).getByRole("button", { name: "Next slide" }), { relatedTarget: document.body });
    tick();
    expect(active()).toMatch(/slide 1/);
    fireEvent.click(within(group).getByRole("button", { name: "Pause slideshow" })); tick();
    expect(active()).toMatch(/slide 1/);
    fireEvent.click(within(group).getByRole("button", { name: "Resume slideshow" })); tick();
    expect(active()).toMatch(/slide 2/);
  });
  it("does not auto advance with reduced motion", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", vi.fn((query: string) => ({ matches: true, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
    get.mockResolvedValue(envelope([book, { ...book, novelId: "8", novelName: "Second title" }]));
    route(<Slider />);
    await act(async () => {});
    act(() => vi.advanceTimersByTime(25_500));
    expect(screen.getByRole("link", { name: "Read A long novel title" })).toBeVisible();
  });
});
