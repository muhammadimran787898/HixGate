import { atom } from 'jotai'
const currentStepAtom = atom(0)

const currentUserDetailsAtom = atom({
  full_name: '',
  user_id: '',
  user_image: '',
})

export { currentUserDetailsAtom, currentStepAtom }


// i want to now add a new form. I have built a part of it below. Help me improve it. This form will allow the user to actually request credentials. The credentials will be for a specific organiation/entity and for a specific application/system. Add a dropdown that has a list of unique organizations also from the cardsData I shared. Make sure the form is fucntional using react-hook-form. Add validations to make sure the inputs make sense for those fields. once the data is submitted, I will make a POST request to an endpoint and receive credentials, i.e API key and API secret. log the expected API response.
