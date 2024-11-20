import React from 'react'
import { CButton } from '@coreui/react'
import FileUpload from '@src/components/commons/FileUpload'

const Interoperatibility = ({ setCurrentStep, currentStep }) => {
  const handleProceed = () => {
    setCurrentStep(currentStep + 1)
  }

  const handleFileUpload = (file) => {
    // Handle the uploaded file
  }
  return (
    <div>
      <h2 className="text-lg font-semibold leading-7 text-left">Interoperability Test</h2>

      <p className="text-sm font-normal leading-5 text-left mt-1">
        Test System Compatibility and Data Exchange with the Health Information Exchange (HIE)
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mt-4">
        <p className="text-base font-medium leading-6 text-left ">
          In this step, you will conduct an interoperability test to ensure that your system can
          accurately and securely exchange data with the Health Information Exchange (HIE). This
          test verifies that your system meets the required standards for seamless data integration
          and communication.
        </p>
      </div>
      <div className="flex justify-end mt-8">
        <CButton
          color="primary"
          className="px-4 py-2"
          onClick={handleProceed}
          style={{ backgroundColor: '#176BB1', border: '0px' }}
        >
          Run Test
        </CButton>
      </div>
      <div className="results">
        <h2 className="text-lg font-semibold leading-7 text-left">Results</h2>
        <p className="text-sm font-normal leading-5 text-left mt-1">
          Review the Findings of the Interoperability Test for System Compatibility and Data
          Exchange
        </p>
        <div className="bg-gray-50 rounded-xl p-4 mt-4">
          <p className="text-base font-medium leading-6 text-left ">
            The system will validate and store the test results after upload. Ensure that all
            interoperability issues are resolved to meet the certification requirements.
          </p>
        </div>
        <h2 className="text-lg font-semibold leading-7 text-left">Summary of Findings</h2>
        <p className="text-sm font-normal leading-5 text-left mt-1">
          The interoperability test has been completed to assess the compatibility of your system
          with the Health Information Exchange (HIE). The following results outline the system’s
          performance in terms of data exchange and integration.
        </p>
        <h2 className="text-lg font-semibold leading-7 text-left mt-4">Test Results</h2>
        <h4 className="font-bold text-base mt-4">Data Exchange Accuracy</h4>
        <ul className="list-disc ml-6 mt-4">
          <li className="mb-6">
            <p className="ml-4 mt-2">
              <span className="font-semibold">Result:</span> Pass
            </p>
            <p className="ml-4 mt-1">
              <span className="font-semibold">Description:</span> Data was exchanged accurately
              between the system and the HIE. No discrepancies were found in the transmitted
              information.
            </p>
          </li>
        </ul>
        <h4 className="font-bold text-base">Communication Protocol Compliance</h4>
        <ul className="list-disc ml-6 mb-6 mt-4">
          <li className="mb-6">
            <p className="ml-4 mt-2">
              <span className="font-semibold">Result:</span> Pass
            </p>
            <p className="ml-4 mt-1">
              <span className="font-semibold">Description:</span> The system adhered to the required
              communication protocols, including HL7 and FHIR standards, ensuring proper data
              exchange.
            </p>
          </li>
        </ul>
        <h4 className="font-bold text-base">Integration with HIE Interfaces</h4>
        <ul className="list-disc ml-6 mb-6 mt-4">
          <li className="mb-6">
            <p className="ml-4 mt-2">
              <span className="font-semibold">Result:</span> Pass
            </p>
            <p className="ml-4 mt-1">
              <span className="font-semibold">Description:</span> The system adhered to the required
              communication protocols, including HL7 and FHIR standards, ensuring proper data
              exchange.
            </p>
          </li>
        </ul>

        <h2 className="text-lg font-semibold leading-7 text-left">Next Steps</h2>
        <h4 className="font-bold text-base">Upload Final Test Results</h4>
        <p className="text-sm font-normal leading-5 text-left mt-1">
          Ensure you upload these final test results to complete the certification process.
        </p>
        <h4 className="font-bold text-base">Review Compliance</h4>
        <p className="text-sm font-normal leading-5 text-left mt-1">
          Review the results and ensure all aspects of the system are aligned with HIE requirements
          for ongoing compliance
        </p>

        <div className="mt-8">
          <h4 className="text-lg font-normal leading-7 text-left mb-3">
            Upload Final Test Results:
          </h4>
          <FileUpload
            fieldname="work"
            doctype="doc_type"
            docname="doc_name"
            label="Click to upload"
            description="PDF, DOCX, DOC or TXT (max. 5 MB)"
            accept=".pdf,.doc,.docx"
            multiple={false}
          />
        </div>

        <div className="flex justify-end mt-8">
          <CButton
            color="primary"
            className="px-4 py-2"
            onClick={handleProceed}
            style={{ backgroundColor: '#176BB1', border: '0px' }}
          >
            Submit
          </CButton>
        </div>
      </div>
    </div>
  )
}

export default Interoperatibility
