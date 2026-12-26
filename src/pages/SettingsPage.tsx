import { useState } from 'react'

import { MainLayout }
  from '../layouts/MainLayout'

import { SettingsTabs }
  from '../components/settings/SettingsTabs'

import { ProfileSettings }
  from '../components/settings/ProfileSettings'

import { SecuritySettings }
  from '../components/settings/SecuritySettings'

import { SystemSettings }
  from '../components/settings/SystemSettings'

import { DeleteAccount }
  from '../components/settings/DeleteAccount'

export function SettingsPage() {

  const [
    activeTab,
    setActiveTab,
  ] = useState<
    'user' | 'system'
  >('user')

  return (

    <MainLayout>

      <div className="max-w-3xl space-y-4">

        <SettingsTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {activeTab ===
          'user' && (
            <div className="max-w-3xl space-y-4">

              <ProfileSettings />

              <SecuritySettings />
              <ProfileSettings />
              <SecuritySettings />
              <DeleteAccount />

            </div>
          )}

        {activeTab ===
          'system' && (
            <SystemSettings />
          )}

      </div>

    </MainLayout>
  )
}