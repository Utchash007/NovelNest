import React from "react";
import { getStoredUsername } from "../storage";

const EditProfileLayout: React.FC = () => (
  <div className="wrap profile-layout">
    <div className="editProfilecontainer">
      <h1>Edit Profile</h1>
      <p className="auth-note" id="profile-note">Profile updates are unavailable in this demo.</p>
      <form onSubmit={(event) => event.preventDefault()} aria-describedby="profile-note">
        <fieldset disabled>
          <label htmlFor="username">Username</label>
          <input type="text" name="username" id="username" defaultValue={getStoredUsername() ?? ""} autoComplete="username" />
          <label htmlFor="email">Email</label>
          <input type="email" name="email" id="email" autoComplete="email" />
          <label htmlFor="oldpassword">Old password</label>
          <input type="password" name="oldpassword" id="oldpassword" autoComplete="current-password" />
          <label htmlFor="newpassword">New password</label>
          <input type="password" name="newpassword" id="newpassword" autoComplete="new-password" />
          <input type="submit" className="button" value="Update Profile" disabled />
        </fieldset>
      </form>
    </div>
  </div>
);

export default EditProfileLayout;
