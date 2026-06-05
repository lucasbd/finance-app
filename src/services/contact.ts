import { supabase }
from './supabase'

type ContactData = {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export async function
createContactMessage(
  data: ContactData
) {

  const {
    error,
  } =
  await supabase
    .from(
      'contact_messages'
    )
    .insert([
      data
    ])

  if (error) {
    throw error
  }

}

export async function
sendContactEmail(
  data: ContactData
) {

  const {
    data: result,
    error,
  } =
  await supabase.functions.invoke(
    'send-contact-email',
    {
      body: data,
    }
  )

  if (error) {
    throw error
  }

  return result

}