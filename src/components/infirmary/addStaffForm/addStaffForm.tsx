'use client';

import { useState } from "react";
import { ButtonGroup, CancelButton, ErrorText, FormContainer, FormGroup, FormInput, FormLabel, FormSelect, SubmitButton } from "./styles";


interface AddStaffFormProps {
  onSave: (nurse: any) => void;
  onCancel: () => void;
}

const AddStaffForm: React.FC<AddStaffFormProps> = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    phone: '',
    license: '',
    department: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const roles = ['Head Nurse', 'Registered Nurse', 'Nurse Practitioner', 'Clinical Nurse'];
  const departments = ['ICU', 'Emergency', 'Surgery', 'Pediatrics'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.role) newErrors.role = 'Role is required';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSave({
      ...formData,
      id: Math.random().toString(36).substring(2, 9) // Generate simple ID
    });
  };

  return (
    <FormContainer>
      <form onSubmit={handleSubmit}>
        <FormGroup>
          <FormLabel>Full Name</FormLabel>
          <FormInput
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <ErrorText>{errors.name}</ErrorText>}
        </FormGroup>

        <FormGroup>
          <FormLabel>Email</FormLabel>
          <FormInput
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <ErrorText>{errors.email}</ErrorText>}
        </FormGroup>

        <FormGroup>
          <FormLabel>Role</FormLabel>
          <FormSelect
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="">Select a role</option>
            {roles.map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </FormSelect>
          {errors.role && <ErrorText>{errors.role}</ErrorText>}
        </FormGroup>

        <FormGroup>
          <FormLabel>Department</FormLabel>
          <FormSelect
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">Select a department</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </FormSelect>
        </FormGroup>

        <FormGroup>
          <FormLabel>Phone</FormLabel>
          <FormInput
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </FormGroup>

        <FormGroup>
          <FormLabel>License Number</FormLabel>
          <FormInput
            type="text"
            name="license"
            value={formData.license}
            onChange={handleChange}
          />
        </FormGroup>

        <ButtonGroup>
          <SubmitButton type="submit">Save</SubmitButton>
          <CancelButton type="button" onClick={onCancel}>Cancel</CancelButton>
        </ButtonGroup>
      </form>
    </FormContainer>
  );
};

export default AddStaffForm;