import React, { useState, useEffect } from 'react'
import {
  CCard,
  CCardHeader,
  CCardBody,
  CButton,
  CModal,
  CModalHeader,
  CModalBody,
  CModalFooter,
  CTabs,
  CTabContent,
  CTabList,
  CTab,
  CTabPanel,
} from '@coreui/react'
import { Rocket, Key, Code, Server, Zap, Copy, FileText, Settings, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEncryptedValue } from '@src/hooks/useDecrypt'
import { toastNotification } from '@src/utils/ToastNotifications'

const ProcessOverview = () => {
  const steps = [
    { icon: <FileText size={24} />, text: 'Onboard a Facility', current: true },
    { icon: <Settings size={24} />, text: 'Configure your platform', current: false },
    { icon: <CheckCircle size={24} />, text: 'Request Production Credentials', current: false },
    { icon: <CheckCircle size={24} />, text: 'Integrate your HMIS to HIE', current: false },
  ]

  return (
    <CCard className="border-0 shadow-md mb-6">
      <CCardBody className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center mb-4 md:mb-0">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full mr-3 ${
                  step.current ? 'bg-[#176BB1] text-white' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step.icon}
              </div>
              <div className="flex flex-col">
                <span
                  className={`font-medium ${step.current ? 'text-[#176BB1]' : 'text-gray-600'}`}
                >
                  Step {index + 1}
                </span>
                <span className={`text-sm ${step.current ? 'text-[#176BB1]' : 'text-gray-500'}`}>
                  {step.text}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block w-12 h-1 mx-4 bg-gray-200">
                  <div
                    className={`h-full ${index === 0 ? 'bg-[#176BB1]' : 'bg-gray-200'}`}
                    style={{ width: '100%' }}
                  ></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CCardBody>
    </CCard>
  )
}

const QuickStartGuide = ({ UATpass }) => {
  const [showCredentials, setShowCredentials] = useState(false)
  const [passData, setPassData] = useState(UATpass)
  const { decrypt: decryptPassword, isDecrypting: isDecryptingPassword } = useEncryptedValue(
    UATpass?.password,
  )

  useEffect(() => {
    if (UATpass) {
      // console.log('UATpass:', UATpass)
      setPassData(UATpass)
    }
  }, [UATpass])

  useEffect(() => {
    if (passData) {
    }
  }, [passData])

  const copyToClipboard = async (text, isEncrypted = false) => {
    if (isEncrypted) {
      try {
        const decryptedText = await decryptPassword()
        await navigator.clipboard.writeText(decryptedText)
        toastNotification('Copied to clipboard!', 'success')
      } catch (error) {
        toastNotification('Failed to copy: ' + error.message, 'error')
      }
    } else {
      await navigator.clipboard.writeText(text)
      toastNotification('Copied to clipboard!', 'success')
    }
  }

  // const handleShowCredentials = async () => {
  //   console.log('handleShowCredentials')
  //   if (UATpass) {
  //     setDecrypting(true)
  //     console.log(UATpass.password)
  //     try {
  //       console.log('Attempting to decrypt password for pass:', UATpass.pass_id)
  //       console.log('Encrypted password:', UATpass.password) // Log the encrypted password

  //       const decrypted = await decryptRSA(UATpass.password)
  //       console.log(decrypted)
  //       console.log('Decryption result:', decrypted) // Log the result of decryption

  //       if (decrypted) {
  //         console.log('Password decrypted successfully')
  //         setShowCredentials(true)
  //         setDecryptedPassword(decrypted)
  //         navigator.clipboard.writeText(decrypted)
  //         copyToClipboard(decrypted)
  //         console.log('Decrypted password:', decrypted)
  //       } else {
  //         throw new Error('Decryption returned null or undefined')
  //       }
  //     } catch (error) {
  //       console.error('Failed to decrypt password:', error)
  //       console.error('Error details:', error.message)
  //       console.error('Error stack:', error.stack)
  //       toastNotification('Failed to decrypt password: ' + error.message, 'error')
  //       setShowCredentials(false)
  //     } finally {
  //       setDecrypting(false)
  //     }
  //   }
  //   setShowCredentials(!showCredentials)
  // }

  return (
    <>
      <CCard className="mt-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CCardHeader className="bg-gradient-to-r from-[#176BB1] to-blue-500 text-white">
          <h2 className="text-2xl font-bold flex items-center">
            <Rocket className="mr-2" /> Quick Start Guide
          </h2>
        </CCardHeader>
        <CCardBody className="p-6">
          <CTabs activeItemKey={1}>
            <CTabList variant="underline-border">
              <CTab aria-controls="uat-tab-pane" itemKey={1}>
                <Key className="mr-2 inline" /> UAT Credentials
              </CTab>
              <CTab aria-controls="production-tab-pane" itemKey={2}>
                <Rocket className="mr-2 inline" /> Production Credentials
              </CTab>
            </CTabList>
            <CTabContent>
              <CTabPanel className="py-3" aria-labelledby="uat-tab-pane" itemKey={1}>
                <div className="mt-4">
                  <div
                    className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-6"
                    role="alert"
                  >
                    <p className="font-bold flex text-lg items-center">
                      <Zap className="mr-2" /> Important:
                    </p>
                    <p className="text-lg">
                      Your test credentials are ready! Start exploring our sandbox right away!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex items-start">
                      <Key className="text-blue-500 mr-3 mt-1" size={24} />
                      <a href="/boarding-pass">
                        <div>
                          <h3 className="text-lg font-semibold mb-2">Access Credentials</h3>
                          <p>
                            Use your pre-configured test/UAT credentials to get started immediately.
                          </p>
                        </div>
                      </a>
                    </div>
                    <div className="flex items-start">
                      <Server className="text-green-500 mr-3 mt-1" size={24} />
                      <a href="/docs">
                        <div>
                          <h3 className="text-lg font-semibold mb-2">Explore Sandbox</h3>
                          <p>Test your integrations in our safe, isolated environment.</p>
                        </div>
                      </a>
                    </div>

                    <div className="flex items-start">
                      <Code className="text-purple-500 mr-3 mt-1" size={24} />
                      <a href="/docs">
                        <div>
                          <h3 className="text-lg font-semibold mb-2">Integrate APIs</h3>
                          <p>
                            Start building with our comprehensive API documentation and samples.
                          </p>
                        </div>
                      </a>
                    </div>
                    <div className="flex items-start">
                      <Rocket className="text-red-500 mr-3 mt-1" size={24} />
                      <a href="/facility-onboarding">
                        <div>
                          <h3 className="text-lg font-semibold mb-2">Go Live</h3>
                          <p>When you&aposre ready, easily transition to production credentials.</p>
                        </div>
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col items-center mt-8">
                    <CButton
                      color="primary"
                      size="lg"
                      className="w-full md:w-auto text-lg py-3 px-6 bg-gradient-to-r from-[#176BB1] to-blue-500 hover:from-[#176BB1] hover:to-blue-600 transition-all duration-300 transform hover:scale-105"
                      onClick={() => setShowCredentials(true)}
                    >
                      <Key className="mr-2 inline" /> View Your Test Credentials
                    </CButton>
                    <p className="mt-2 text-sm text-gray-600">
                      Click to reveal your sandbox username and password
                    </p>
                  </div>
                </div>
              </CTabPanel>
              <CTabPanel className="py-3" aria-labelledby="production-tab-pane" itemKey={2}>
                <div className="mt-4">
                  <h3 className="text-xl font-semibold mb-4">Ready for Production?</h3>
                  <p className="mb-4">
                    Once you&aposve tested your integration in the sandbox environment, you can
                    begin the process of creating production credentials through the simple 4 step
                    process
                  </p>
                  <ProcessOverview />
                  <div className="flex justify-center">
                    <Link to="/facility-onboarding">
                      <CButton
                        color="success"
                        size="lg"
                        className="w-full md:w-auto text-white text-lg py-3 px-6 bg-gradient-to-r from-[#176BB1] to-blue-600 hover:from-[#176BB1] hover:to-blue-600 transition-all duration-300 transform hover:scale-105"
                      >
                        <Rocket className="mr-2 inline" /> Start Process
                      </CButton>
                    </Link>
                  </div>
                </div>
              </CTabPanel>
            </CTabContent>
          </CTabs>
        </CCardBody>
      </CCard>

      <CModal visible={showCredentials} onClose={() => setShowCredentials(false)}>
        <CModalHeader closeButton>
          <h5 className="text-xl font-bold">Your Test Credentials</h5>
        </CModalHeader>
        <CModalBody>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Username</label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                  User
                </span>
                <input
                  type="text"
                  className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md focus:ring-[#176BB1] focus:border-[#176BB1] sm:text-sm border-gray-300"
                  value={UATpass?.username}
                  readOnly
                />
                <button
                  type="button"
                  onClick={() => copyToClipboard(UATpass.username)}
                  className="ml-2 inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#176BB1]"
                >
                  <Copy size={16} />
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <input
                  type="password"
                  className="flex-1 min-w-0 block w-full px-3 py-2 rounded-md focus:ring-[#176BB1] focus:border-[#176BB1] sm:text-sm border-gray-300"
                  value={UATpass?.password}
                  readOnly
                />
                <button
                  type="button"
                  onClick={() => copyToClipboard(UATpass?.password, true)}
                  disabled={isDecryptingPassword}
                  className="ml-2 inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#176BB1]"
                >
                  {isDecryptingPassword ? (
                    <span className="animate-spin">⌛</span>
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowCredentials(false)}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}

export default QuickStartGuide
