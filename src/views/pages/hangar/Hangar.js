import React, { useState } from 'react'
import EmptyPage from '../../../components/EmptyState'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardHeader,
  CFormInput,
  CButton,
  CImage,
} from '@coreui/react'
import { appCategories } from '../../../dummyData/dummyData'
import AppsList from '../../../components/apps/AppsList'

const Hangar = () => {
  const [data, setControlData] = useState('null')

  if (data == null) {
    return <EmptyPage />
  } else {
    return <AppsList />
  }
}

export default Hangar

//       <CRow>
//         <CCol md="4">
//           <CCard>
//             <CImage variant="top" src="path/to/frappe-builder-image.png" />
//             <CCardBody>
//               <CCardTitle>Frappe Builder</CCardTitle>
//               <CCardText>Low-code website builder for designers and developers</CCardText>
//             </CCardBody>
//           </CCard>
//         </CCol>
//         <CCol md="4">
//           <CCard>
//             <CImage variant="top" src="path/to/gameplan-image.png" />
//             <CCardBody>
//               <CCardTitle>Gameplan</CCardTitle>
//               <CCardText>
//                 Delightful, open-source, work communication tool for remote teams
//               </CCardText>
//             </CCardBody>
//           </CCard>
//         </CCol>
//         <CCol md="4">
//           <CCard>
//             <CImage variant="top" src="path/to/frappe-crm-image.png" />
//             <CCardBody>
//               <CCardTitle>Frappe CRM</CCardTitle>
//               <CCardText>
//                 Modern and 100% Open-source CRM solution to supercharge your sales...
//               </CCardText>
//             </CCardBody>
//           </CCard>
//         </CCol>
//       </CRow>
//       {/* Repeat the above block for other featured apps */}
//       <CRow className="my-4">
//         <CCol>
//           <h2>Most Installed</h2>
//         </CCol>
//       </CRow>
//       <CRow>
//         <CCol md="4">
//           <CCard>
//             <CImage variant="top" src="path/to/erpnext-image.png" />
//             <CCardBody>
//               <CCardTitle>ERPNext</CCardTitle>
//               <CCardText>Worlds best free and open source ERP</CCardText>
//             </CCardBody>
//           </CCard>
//         </CCol>
//         <CCol md="4">
//           <CCard>
//             <CImage variant="top" src="path/to/email-delivery-service-image.png" />
//             <CCardBody>
//               <CCardTitle>Email Delivery Service</CCardTitle>
//               <CCardText>A plug and play email delivery service for Frappe Cloud.</CCardText>
//             </CCardBody>
//           </CCard>
//         </CCol>
//         <CCol md="4">
//           <CCard>
//             <CImage variant="top" src="path/to/india-compliance-image.png" />
//             <CCardBody>
//               <CCardTitle>India Compliance</CCardTitle>
//               <CCardText>
//                 Simple, yet powerful compliance solutions for Indian businesses
//               </CCardText>
//             </CCardBody>
//           </CCard>
//         </CCol>
//       </CRow>
//       {/* Repeat the above block for other most installed apps */}
//     </CCol>
//   </CRow>
// </CContainer>
