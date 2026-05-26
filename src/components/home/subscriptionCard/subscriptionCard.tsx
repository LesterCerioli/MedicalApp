import React, { useState, FormEvent, ChangeEvent } from "react";
import { 
  CardContainer,
  ToggleButton,
  Form,
  FormGroup,
  Label,
  Input,
  Select,
  SubmitButton,
  CancelButton,
  ButtonGroup,
  ErrorText,
  InputWrapper,
  ToggleVisibilityButton,
  PlanToggleContainer,
  PlanToggleWrapper,
  PlanToggleInput,
  PlanToggleSlider,
  PlanOption,
  PaymentValueDisplay
} from './styles';
import { 
  CardAdministrators,
  validateCardNumber,
  validateCVV,
  getCardNumberMaxLength,
  getCVVMaxLength
} from '../../../services/cardValidationService';

interface FormData {
  name: string;
  organizationName: string;
  email: string;
  country: string;
  paymentMethod: string;
  boletoCode?: string;
  cardType: string;
  cardNumber: string;
  cvv: string;
  expirationDate: string;
  planType: 'month' | 'year';
  planPrice: number;
}

const countries = [
  "United States",
  "Brazil",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Spain",
  "Portugal",
  "Japan",
  "Australia"
];

const SubscriptionCard: React.FC = () => {
  const [showForm, setShowForm] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    organizationName: "",
    email: "",
    country: "",
    paymentMethod: "",
    boletoCode: "",
    cardType: "",
    cardNumber: "",
    cvv: "",
    expirationDate: "",
    planType: 'month',
    planPrice: 400
  });
  const [showCardNumber, setShowCardNumber] = useState<boolean>(false);
  const [showCVV, setShowCVV] = useState<boolean>(false);
  const [errors, setErrors] = useState<{
    cardNumber?: string;
    cvv?: string;
    cardType?: string;
    cvvLimit?: string;
    paymentMethod?: string;
    boletoCode?: string;
  }>({});

  const handleClick = () => {
    setShowForm((prevState) => !prevState);
  };

  const handlePlanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isYearly = e.target.checked;
    updatePlanType(isYearly);
  };

  const updatePlanType = (isYearly: boolean) => {
    setFormData(prev => ({
      ...prev,
      planType: isYearly ? 'year' : 'month',
      planPrice: isYearly ? 3300 : 400
    }));
  };

  const handlePlanOptionClick = (type: 'month' | 'year') => {
    setFormData(prev => ({
      ...prev,
      planType: type,
      planPrice: type === 'year' ? 3300 : 400
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === "country") {
      setFormData(prev => ({
        ...prev,
        country: value,
        ...(prev.paymentMethod === "Boleto" && value !== "Brazil" && {
          paymentMethod: "",
          boletoCode: ""
        })
      }));
    } else if (name === "paymentMethod") {
      setFormData(prev => ({
        ...prev,
        paymentMethod: value,
        ...(value !== "Credit Card" && {
          cardType: "",
          cardNumber: "",
          cvv: "",
          expirationDate: ""
        }),
        ...(value !== "Boleto" && { boletoCode: "" })
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleCardTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    setFormData(prev => ({ ...prev, cardType: value }));
    setErrors(prev => ({ ...prev, cardType: undefined, cvvLimit: undefined }));
    
    if (formData.cardNumber) {
      const isValid = validateCardNumber(formData.cardNumber, value);
      setErrors(prev => ({
        ...prev,
        cardNumber: isValid ? undefined : 'Invalid card number for this type'
      }));
    }
  };

  const handleCardNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    const cardType = formData.cardType;
    const maxDigits = cardType ? getCardNumberMaxLength(cardType) : 16;
    
    const input = rawValue.slice(0, maxDigits);
    setFormData(prev => ({ ...prev, cardNumber: input }));

    if (cardType) {
      const isValid = validateCardNumber(input, cardType);
      setErrors(prev => ({
        ...prev,
        cardNumber: isValid ? undefined : `Card number must have ${maxDigits} digits`
      }));
    }
  };

  const handleCVVChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const maxLength = 3;
    
    if (value.length > maxLength) {
      return;
    }
    
    setFormData(prev => ({ ...prev, cvv: value }));
    
    setErrors(prev => ({ ...prev, cvv: undefined }));
    
    if (value.length !== maxLength && value.length > 0) {
      setErrors(prev => ({
        ...prev,
        cvv: 'CVV must be exactly 3 digits'
      }));
    }
  };

  const handleExpirationDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
    }
    setFormData(prev => ({ ...prev, expirationDate: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (formData.paymentMethod === "Boleto" && formData.country !== "Brazil") {
      setErrors({
        paymentMethod: 'Bank Slip is only available for Brazil'
      });
      return;
    }
    
    const newErrors = {
      paymentMethod: !formData.paymentMethod ? 'Please select a payment method' : undefined,
      ...(formData.paymentMethod === 'Credit Card' && {
        cardType: !formData.cardType ? 'Please select a card type' : undefined,
        cardNumber: !formData.cardType || !validateCardNumber(formData.cardNumber, formData.cardType) 
          ? 'Invalid card number' 
          : undefined,
        cvv: formData.cvv.length !== 3 ? 'CVV must be exactly 3 digits' : undefined
      }),
      ...(formData.paymentMethod === 'Boleto' && formData.boletoCode && {
        boletoCode: formData.boletoCode.length < 10 ? 'Boleto code must be at least 10 characters' : undefined
      })
    };
    
    setErrors(newErrors);
    
    if (!Object.values(newErrors).some(error => error)) {
      const planText = formData.planType === 'month' ? 'Monthly (U$400)' : 'Yearly (U$3,300)';
      alert(`Payment processed successfully!\nPlan: ${planText}`);
      handleCancel();
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setFormData({
      name: "",
      organizationName: "",
      email: "",
      country: "",
      paymentMethod: "",
      boletoCode: "",
      cardType: "",
      cardNumber: "",
      cvv: "",
      expirationDate: "",
      planType: 'month',
      planPrice: 400
    });
    setShowCardNumber(false);
    setShowCVV(false);
    setErrors({});
  };

  const formatCardDisplay = (value: string, show: boolean) => {
    if (!value) return '';
    if (show) return value;
    return '*'.repeat(value.length);
  };

  const formatCVVDisplay = (value: string, show: boolean) => {
    if (!value) return '';
    return show ? value : '*'.repeat(value.length);
  };

  return (
    <CardContainer isFormVisible={showForm}>
      <ToggleButton onClick={handleClick}>
        {showForm ? "Close Form" : "Subscribe Now"}
      </ToggleButton>

      {showForm && (
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="organizationName">Organization Name</Label>
            <Input
              id="organizationName"
              type="text"
              name="organizationName"
              value={formData.organizationName}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </FormGroup>

          <FormGroup>
  <Label>Plan Type</Label>
  <PlanToggleContainer>
    <PlanOption
      active={formData.planType === 'month'}
      onClick={() => handlePlanOptionClick('month')}
      clickable
    >
      Monthly
    </PlanOption>

    <PlanToggleWrapper 
      onClick={() => {
        const newPlanType = formData.planType === 'month' ? 'year' : 'month';
        handlePlanOptionClick(newPlanType);
      }}
      clickable
    >
      <PlanToggleInput 
        type="checkbox" 
        checked={formData.planType === 'year'}
        onChange={handlePlanChange}
      />
      <PlanToggleSlider /> {/* Este é o elemento visual da flag/alavanca */}
    </PlanToggleWrapper>

    <PlanOption
      active={formData.planType === 'year'}
      onClick={() => handlePlanOptionClick('year')}
      clickable
    >
      Yearly
    </PlanOption>
  </PlanToggleContainer>
  <PaymentValueDisplay>
    {formData.planType === 'month' ? 'U$400/month' : 'U$3,300/year (save 30%)'}
  </PaymentValueDisplay>
</FormGroup>

          <FormGroup>
            <Label htmlFor="country">Country</Label>
            <Select
              id="country"
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              required
            >
              <option value="" disabled>Select your country</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </Select>
          </FormGroup>

          <FormGroup>
            <Label htmlFor="paymentMethod">Payment Method</Label>
            <Select
              id="paymentMethod"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleInputChange}
              required
            >
              <option value="" disabled>Select payment method</option>
              <option value="Credit Card">Credit Card</option>
              {formData.country === "Brazil" && (
                <option value="Boleto">Bank Slip (Boleto)</option>
              )}
            </Select>
            {errors.paymentMethod && <ErrorText>{errors.paymentMethod}</ErrorText>}
          </FormGroup>

          {formData.paymentMethod === 'Credit Card' && (
            <>
              <FormGroup>
                <Label htmlFor="cardType">Card Type</Label>
                <Select
                  id="cardType"
                  name="cardType"
                  value={formData.cardType}
                  onChange={handleCardTypeChange}
                  required
                >
                  <option value="" disabled>Select card type</option>
                  {CardAdministrators.map((card) => (
                    <option key={card} value={card}>{card}</option>
                  ))}
                </Select>
                {errors.cardType && <ErrorText>{errors.cardType}</ErrorText>}
              </FormGroup>

              <FormGroup>
                <Label htmlFor="cardNumber">Card Number</Label>
                <InputWrapper>
                  <Input
                    id="cardNumber"
                    type={showCardNumber ? "text" : "password"}
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleCardNumberChange}
                    maxLength={formData.cardType === 'American Express' ? 17 : 19}
                    placeholder={formData.cardType === 'American Express' ? '•••• •••••• •••••' : '•••• •••• •••• ••••'}
                    data-masked="true"
                    required
                  />
                  <ToggleVisibilityButton 
                    type="button" 
                    onClick={() => setShowCardNumber(!showCardNumber)}
                  >
                    {showCardNumber ? 'Hide' : 'Show'}
                  </ToggleVisibilityButton>
                </InputWrapper>
                {errors.cardNumber && <ErrorText>{errors.cardNumber}</ErrorText>}
              </FormGroup>

              <FormGroup>
                <Label htmlFor="cvv">CVV</Label>
                <InputWrapper>
                  <Input
                    id="cvv"
                    type={showCVV ? "text" : "password"}
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleCVVChange}
                    maxLength={3}
                    placeholder="•••"
                    data-masked="true"
                    required
                  />
                  <ToggleVisibilityButton 
                    type="button" 
                    onClick={() => setShowCVV(!showCVV)}
                  >
                    {showCVV ? 'Hide' : 'Show'}
                  </ToggleVisibilityButton>
                </InputWrapper>
                {errors.cvv && <ErrorText>{errors.cvv}</ErrorText>}
              </FormGroup>

              <FormGroup>
                <Label htmlFor="expirationDate">Expiration Date</Label>
                <Input
                  id="expirationDate"
                  type="text"
                  name="expirationDate"
                  value={formData.expirationDate}
                  onChange={handleExpirationDateChange}
                  placeholder="MM/YY"
                  maxLength={5}
                  required
                />
              </FormGroup>
            </>
          )}

          {formData.paymentMethod === 'Boleto' && (
            <FormGroup>
              <Label htmlFor="boletoCode">Boleto Code</Label>
              <Input
                id="boletoCode"
                type="text"
                name="boletoCode"
                value={formData.boletoCode || ''}
                onChange={handleInputChange}
                placeholder="12345.67890.12345.678901.12345.678901.1.12345678901234"
              />
              {errors.boletoCode && <ErrorText>{errors.boletoCode}</ErrorText>}
            </FormGroup>
          )}

          <ButtonGroup>
            <SubmitButton type="submit">Submit</SubmitButton>
            <CancelButton type="button" onClick={handleCancel}>
              Cancel
            </CancelButton>
          </ButtonGroup>
        </Form>
      )}
    </CardContainer>
  );
};

export default SubscriptionCard;