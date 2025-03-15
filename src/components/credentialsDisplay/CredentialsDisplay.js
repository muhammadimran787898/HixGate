import React, { useState } from 'react'
import { CCard, CCardBody, CCardHeader, CButton, CRow, CCol, CTooltip, CAlert } from '@coreui/react'
import { Eye, EyeOff, Copy, ExternalLink, Key, User, IdCard } from 'lucide-react'

const CredentialsDisplay = ({
  pass,
  baseURL,
  showCredentials,
  decryptedPassword,
  decryptedSecret,
  handleShowCredentials,
  copyToClipboard,
}) => {
  const consumerKey = pass.authorization_type == 'U' ? 'SAFARICOM-CONSORTIUM-SANDBOX' : pass.name

  const CredentialItem = ({ label, value, icon: Icon, canCopy = true }) => (
    <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
      <div className="d-flex align-items-center">
        <Icon size={18} className="me-2 text-[#176BB1]" />
        <span className="fw-medium text-muted">{label}:</span>
      </div>
      <div className="d-flex align-items-center">
        <span className={`font-monospace ${showCredentials ? 'text-dark' : 'text-secondary'}`}>
          {showCredentials ? value : '****************************'}
        </span>
        {canCopy && showCredentials && (
          <CTooltip content="Copy to clipboard">
            <Copy
              size={16}
              className="ms-2 cursor-pointer text-[#176BB1]"
              onClick={() => copyToClipboard(value)}
            />
          </CTooltip>
        )}
      </div>
    </div>
  )

  return (
    <CCard className="mt-4 shadow-sm">
      <CCardHeader className="bg-[#176BB1] text-white">
        <h4 className="mb-0">Credentials</h4>
      </CCardHeader>
      <CCardBody>
        <CAlert color="info" className="d-flex align-items-center">
          <strong className="me-2">Base URL:</strong>
          <a
            href={baseURL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-decoration-none d-flex align-items-center"
          >
            <span>{baseURL}</span>
            <ExternalLink size={14} className="ms-1" />
          </a>
        </CAlert>

        <CRow className="mt-4 mx-4">
          <CCol md={6}>
            <h5 className="mb-3 text-[#176BB1] fw-bold">Token Authentication</h5>
            <CredentialItem label="Agent" value={consumerKey} icon={IdCard} />
            <CredentialItem
              label="Key"
              value={pass.client_id || 'Key not available'}
              icon={User}
            />
            <CredentialItem
              label="Secret"
              value={
                showCredentials
                  ? decryptedSecret === 'Secret not available'
                    ? decryptedSecret
                    : decryptedSecret || 'Decrypting...'
                  : '••••••••••••'
              }
              // value="Secret not available"
              icon={Key}
            />
          </CCol>
          <CCol md={6}>
            <h5 className="mb-3 text-[#176BB1] fw-bold">Basic Authentication</h5>
            <CredentialItem label="Username" value={pass.username} icon={User} />
            <CredentialItem
              label="Password"
              value={showCredentials ? decryptedPassword || 'Decrypting...' : '••••••••••••'}
              icon={Key}
            />
          </CCol>
        </CRow>

        {/* <div className="mt-4 mx-4">
          <h5 className="mb-3 text-[#176BB1] fw-bold">Authentication Credentials</h5>
          <CredentialItem label="Agent" value={pass.name} icon={IdCard} />
          <CredentialItem label="Username" value={pass.username} icon={User} />
          <CredentialItem
            label="Password"
            value={showCredentials ? decryptedPassword || 'Decrypting...' : '••••••••••••'}
            icon={Key}
          />
          <CredentialItem label="Key" value={pass.client_id || 'Key not available'} icon={User} />
          <CredentialItem
            label="Secret"
            value={
              showCredentials
                ? decryptedSecret === 'Secret not available'
                  ? decryptedSecret
                  : decryptedSecret || 'Decrypting...'
                : '••••••••••••'
            }
            icon={Key}
          />
          {import.meta.env.VITE_ALLOW_SELF_TOKEN_GENERATION === 'true' ? (
            <CredentialItem
              label="Secret"
              value={
                showCredentials
                  ? decryptedSecret === 'Secret not available'
                    ? decryptedSecret
                    : decryptedSecret || 'Decrypting...'
                  : '••••••••••••'
              }
              icon={Key}
            />
          ) : null}
        </div> */}

        <CButton
          className="mt-4 w-100 d-flex align-items-center justify-content-center"
          onClick={handleShowCredentials}
          style={{
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: '#176BB1',
            color: '#176BB1',
            backgroundColor: 'transparent',
          }}
        >
          {showCredentials ? (
            <>
              Hide Credentials
              <EyeOff size={18} className="ms-2" />
            </>
          ) : (
            <>
              Show Credentials
              <Eye size={18} className="ms-2" />
            </>
          )}
        </CButton>
      </CCardBody>
    </CCard>
  )
}

export default CredentialsDisplay
