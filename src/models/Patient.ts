export class Patient {
  constructor(
    public patientId: number,
    public firstName: string,
    public lastName: string,
    public dateOfBirth: Date,
    public phoneNo?: string,
    public email?: string,
    public mailingAddress?: string,
  ) {}

  // Calculate current age based on Date of Birth
  public getAge(): number {
    const today = new Date();
    let age = today.getFullYear() - this.dateOfBirth.getFullYear();
    const monthDifference = today.getMonth() - this.dateOfBirth.getMonth();

    // Subtract 1 if the birthday hasn't happened yet this year
    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < this.dateOfBirth.getDate())
    ) {
      age--;
    }
    return age;
  }

  // Custom JSON serialization to include the calculated age
  public toJSON() {
    return {
      patientId: this.patientId,
      firstName: this.firstName,
      lastName: this.lastName,
      phoneNo: this.phoneNo || null,
      email: this.email || null,
      mailingAddress: this.mailingAddress || null,
      dateOfBirth: this.dateOfBirth.toISOString().split("T")[0], // Format as YYYY-MM-DD
      age: this.getAge(),
    };
  }
}
