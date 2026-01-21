import { useState } from 'react'
import Layout from '../components/layout/Layout'
import { Card, Button, Input, Textarea } from '../components/common'
import { useTheme } from '../context/ThemeContext'
import { SunIcon, MoonIcon, ComputerDesktopIcon } from '@heroicons/react/24/outline'

const Settings = () => {
  const { theme, setTheme } = useTheme()
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1 555-123-4567',
    company: 'Acme Inc',
    bio: 'Sales manager with 10+ years of experience in enterprise software.',
  })

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfile(prev => ({ ...prev, [name]: value }))
  }

  const themeOptions = [
    { value: 'light', label: 'Light', icon: SunIcon },
    { value: 'dark', label: 'Dark', icon: MoonIcon },
    { value: 'system', label: 'System', icon: ComputerDesktopIcon },
  ]

  return (
    <Layout>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
          Settings
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
          Manage your account and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <Card title="Profile Information" subtitle="Update your personal details">
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  name="firstName"
                  value={profile.firstName}
                  onChange={handleProfileChange}
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  value={profile.lastName}
                  onChange={handleProfileChange}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                />
                <Input
                  label="Phone"
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                />
              </div>
              <Input
                label="Company"
                name="company"
                value={profile.company}
                onChange={handleProfileChange}
              />
              <Textarea
                label="Bio"
                name="bio"
                rows={3}
                value={profile.bio}
                onChange={handleProfileChange}
              />
              <div className="flex justify-end">
                <Button>Save Changes</Button>
              </div>
            </form>
          </Card>

          {/* Notification Settings */}
          <Card title="Notifications" subtitle="Manage how you receive notifications">
            <div className="space-y-4">
              {[
                { label: 'Email notifications', description: 'Receive email updates about your deals' },
                { label: 'Push notifications', description: 'Get notified on your device' },
                { label: 'Weekly summary', description: 'Receive a weekly report of your activities' },
                { label: 'Deal reminders', description: 'Get reminded about upcoming deal deadlines' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {item.label}
                    </p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked={index < 2}
                      className="sr-only peer"
                    />
                    <div className="
                      w-11 h-6 bg-neutral-200 dark:bg-neutral-700
                      peer-focus:ring-2 peer-focus:ring-primary-500
                      rounded-full peer
                      peer-checked:after:translate-x-full
                      after:content-['']
                      after:absolute after:top-[2px] after:left-[2px]
                      after:bg-white after:rounded-full
                      after:h-5 after:w-5 after:transition-all
                      peer-checked:bg-primary-500
                    " />
                  </label>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Theme Settings */}
          <Card title="Appearance" subtitle="Customize the look and feel">
            <div className="space-y-2">
              {themeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTheme(option.value)}
                  className={`
                    w-full flex items-center gap-3 p-3 rounded-lg
                    transition-colors duration-150
                    ${theme === option.value
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800'
                      : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-transparent hover:bg-neutral-100 dark:hover:bg-neutral-700'
                    }
                  `}
                >
                  <option.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </Card>

          {/* Avatar */}
          <Card title="Profile Picture">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-primary-500 flex items-center justify-center text-3xl font-bold text-white mb-4">
                JD
              </div>
              <Button variant="outline" size="sm">
                Change Photo
              </Button>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card title="Danger Zone">
            <div className="space-y-3">
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <Button variant="danger" className="w-full">
                Delete Account
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  )
}

export default Settings
