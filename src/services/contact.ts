import { supabase } from './supabase'


type ContactData = {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}


export async function createContactMessage(data: ContactData) {

  const { error } = await supabase
    .from('contact_messages')
    .insert([data])

  if (error) {
    throw error
  }

}


// "website" é o campo isca (honeypot): pessoas deixam vazio, robôs preenchem
export async function sendContactEmail(
  data: ContactData,
  website = ''
) {

  const { data: result, error } =
    await supabase.functions.invoke(
      'send-contact-email',
      {
        body: { ...data, website },
      }
    )

  if (error) {
    throw error
  }

  return result

}