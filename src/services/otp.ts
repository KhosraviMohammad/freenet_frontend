// OTP Service for Lotus-Tel integration
const OTP_BASE_URL = 'https://freenetstaging.lotustel.ir/api/external/lotus-tel';

interface GetTokenResponse {
  code: number;
  message: string;
  data: {
    accessToken: string;
    expireDate: string;
  };
}

interface SendOtpRequest {
  MessageId: number;
  MobileNo: string;
}

interface SendOtpResponse {
  Code: number;
  Message: string;
  DATA: {
    otp: string;
  };
}

interface VerifyOtpRequest {
  MobileNo: string;
  otp: string;
}

interface VerifyOtpResponse {
  code: number;
  message: string;
}

class OtpService {
  private accessToken: string | null = null;

  async getToken(): Promise<string> {
    try {
      const response = await fetch(`${OTP_BASE_URL}/getToken`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data: GetTokenResponse = await response.json();
      
      if (data.code !== 0) {
        throw new Error(data.message || 'Token error');
      }

      this.accessToken = data.data.accessToken;
      return data.data.accessToken;
    } catch (error) {
      console.error('Error getting OTP token:', error);
      throw new Error('OTP token error');
    }
  }

  async sendOtp(mobileNo: string): Promise<void> {
    try {
      if (!this.accessToken) {
        await this.getToken();
      }

      const response = await fetch(`${OTP_BASE_URL}/SendOtp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.accessToken}`,
        },
        body: JSON.stringify({
          MessageId: 1,
          MobileNo: mobileNo,
        } as SendOtpRequest),
      });

      const data: SendOtpResponse = await response.json();
      
      if (data.Code !== 0) {
        throw new Error(data.Message || 'Send OTP error');
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
      throw error instanceof Error ? error : new Error('Send OTP error');
    }
  }

  async verifyOtp(mobileNo: string, otp: string): Promise<boolean> {
    try {
      if (!this.accessToken) {
        await this.getToken();
      }

      const response = await fetch(`${OTP_BASE_URL}/ConfirmOtp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.accessToken}`,
        },
        body: JSON.stringify({
          MobileNo: mobileNo,
          otp: otp,
        } as VerifyOtpRequest),
      });

      const data: VerifyOtpResponse = await response.json();
      
      return data.code === 0;
    } catch (error) {
      console.error('Error verifying OTP:', error);
      return false;
    }
  }

  clearToken(): void {
    this.accessToken = null;
  }
}

export const otpService = new OtpService();
