import { useState } from "react";

const customers = [
  {
    id: 1,
    name: "Virat Kohli",
    email: "virat@gmail.com",
    phone: "9876543210",
  },
  {
    id: 2,
    name: "MS Dhoni",
    email: "dhoni@gmail.com",
    phone: "9876543211",
  },
  {
    id: 3,
    name: "Jadeja",
    email: "jadeja@gmail.com",
    phone: "7090011397",
  },
];

function CustomerForm({ customer }) {
  const [name, setName] = useState(customer.name);
  const [email, setEmail] = useState(customer.email);
  const [phone, setPhone] = useState(customer.phone);

  return (
    <div>
      <h2>Edit Customer Details</h2>

      <p>Selected Customer: {customer.name}</p>

      <div>
        <label>Name: </label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <br />

      <div>
        <label>Email: </label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <br />

      <div>
        <label>Phone: </label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>

      <br />

      <h3>Current Form State</h3>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
    </div>
  );
}

function Admin() {
  // Initially, no customer is selected
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <div>
      <h3>Select Customer</h3>

      {customers.map((customer) => (
        <button key={customer.id} onClick={() => setSelectedCustomer(customer)}>
          {customer.name}
        </button>
      ))}

      <hr />

      {selectedCustomer ? (
        <CustomerForm
          // key={selectedCustomer.id}
          customer={selectedCustomer}
        />
      ) : (
        <p>Please select a customer to edit their details.</p>
      )}
    </div>
  );
}

export default Admin;
