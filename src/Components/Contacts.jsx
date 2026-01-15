import contacts from './contacts.module.css';

const Contacts = () => {
  return (
    <div>
      <a
        href='https://api.whatsapp.com/send?phone=5521976857107'
        target='_blank'
        className={`${contacts.boxContacts} ${contacts.whatsapp}`}
      >
        <i className='bi bi-whatsapp'></i>
      </a>
      <a
        href='https://www.instagram.com/marianasaraiva.vet/'
        target='_blank'
        className={`${contacts.boxContacts} ${contacts.instagram}`}
      >
        <i id='instagram' className='bi bi-instagram'></i>
      </a>
      <a
        href='https://www.linkedin.com/in/mariana-carolina-saraiva-153737194/'
        target='_blank'
        className={`${contacts.boxContacts} ${contacts.linkedin}`}
      >
        <i id='linkedin' className='bi bi-linkedin'></i>
      </a>
    </div>
  );
};

export default Contacts;
