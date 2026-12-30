"use client";

import { useState } from "react";

import ProfileSettings from "../components/settings/ProfileSettings";
import AccountSettings from "../components/settings/AccountSettings";
import PreferencesSettings from "../components/settings/PreferencesSettings";
import { useTheme } from "../components/ThemeProvider";

export default function SettingsPage() {
  // Profile States
  const [name, setName] = useState("Umair");
  const [email, setEmail] = useState("umair@example.com");
  const [company, setCompany] = useState("LaunchDesk");

  // Password States
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Preferences States
 const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);

  // Password Handler
  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }

    if (newPassword.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    alert("Password form validated successfully!");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Settings
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your profile, account and preferences.
        </p>
      </div>

      {/* Profile */}
      <ProfileSettings
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        company={company}
        setCompany={setCompany}
      />

      {/* Account */}
      <AccountSettings
        currentPassword={currentPassword}
        setCurrentPassword={setCurrentPassword}
        newPassword={newPassword}
        setNewPassword={setNewPassword}
        confirmPassword={confirmPassword}
        setConfirmPassword={setConfirmPassword}
        handlePasswordChange={handlePasswordChange}
      />

      {/* Preferences */}
      <PreferencesSettings
        theme={theme}
        setTheme={setTheme}
        notifications={notifications}
        setNotifications={setNotifications}
      />

    </div>
  );
}