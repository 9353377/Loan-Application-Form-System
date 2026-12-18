export type PinLookupResult = {
    city: string;
    state: string;
    postOffice: string;
  };
  
  const PIN_DATA: Record<
    string,
    PinLookupResult
  > = {
    "110001": {
      city: "New Delhi",
      state: "Delhi",
      postOffice: "Connaught Place",
    },
  
    "400001": {
      city: "Mumbai",
      state: "Maharashtra",
      postOffice: "Fort",
    },
  
    "560001": {
      city: "Bengaluru",
      state: "Karnataka",
      postOffice: "Bengaluru GPO",
    },
  
    "600001": {
      city: "Chennai",
      state: "Tamil Nadu",
      postOffice: "Chennai GPO",
    },
  
    "700001": {
      city: "Kolkata",
      state: "West Bengal",
      postOffice: "Kolkata GPO",
    },
  };
  
  export async function lookupPinCode(
    pinCode: string
  ): Promise<PinLookupResult | null> {
    const pin = pinCode.trim();
  
    if (!/^\d{6}$/.test(pin)) {
      return null;
    }
  
    // Simulate an API request.
    await new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });
  
    return PIN_DATA[pin] ?? null;
  }