import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAtom } from 'jotai'
import { CCard, CCardBody, CCol, CRow, CButton, CSpinner } from '@coreui/react'
import CompletedIllustration from '../assets/undraw/undraw_completed.svg'

import { authAtoms } from '@src/state/atoms'
import { useGlobalData } from '@src/GlobalDataContext'
import { useFetchUserOrganizations } from '@src/hooks/useApiHooks'

const Confirmation = ({ setCurrentStep, currentStep }) => {
  const navigate = useNavigate()
  const { currentUserEmailAtom } = authAtoms
  const [currentUserEmail] = useAtom(currentUserEmailAtom)

  const { setUserOrganizations } = useGlobalData()
  const {
    organizations,
    isLoading: orgLoading,
    isError: orgError,
  } = useFetchUserOrganizations(currentUserEmail)

  useEffect(() => {
    if (currentUserEmail) {
      if (!orgLoading && !orgError && organizations) {
        setUserOrganizations(organizations)
      }
    }
  }, [currentUserEmail, orgLoading])

  const handleContinue = () => {
    setCurrentStep(currentStep + 1)
  }

  const handleExit = () => {
    navigate('/boarding-pass')
  }

  return (
    <CCard className="text-center">
      <CCardBody>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <img
              src={CompletedIllustration}
              alt="Completion Illustration"
              style={{ maxWidth: '200px', marginBottom: '2rem', margin: 'auto' }}
            />
            <h2 className="mb-4">Facility Onboarding Successfully Completed!</h2>
            <p className="mb-5">
              You will now be redirected to the credentials page where you can make authorization
              requests for your facility's systems.
            </p>
            <CRow className="justify-content-center">
              <CCol xs={12} sm={6} md={4} className="mb-3">
                <CButton color="secondary" size="md" className="px-4 w-100" onClick={handleExit}>
                  {orgLoading ? (
                    <>
                      <CSpinner
                        size="sm"
                        variant="grow"
                        style={{ width: '1.5rem', height: '1.5rem' }}
                      />
                    </>
                  ) : (
                    'Exit'
                  )}
                </CButton>
              </CCol>
            </CRow>
          </CCol>
        </CRow>
      </CCardBody>
    </CCard>
  )
}

export default Confirmation
