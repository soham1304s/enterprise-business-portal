"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { employeeService } from "@/services/employeeService";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save, Loader2, User, MapPin, GraduationCap, Landmark, FileText, Upload } from "lucide-react";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function EditProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profileId, setProfileId] = useState<string>("");

  const [formData, setFormData] = useState<any>({
    firstName: "",
    lastName: "",
    email: "",
    personalEmail: "",
    phone: "",
    employeeId: "",
    department: "",
    designation: "",
    dob: "",
    gender: "",
    maritalStatus: "",
    bloodGroup: "",
    joiningDate: "",
    addresses: {
      current: { address: "", city: "", state: "", pin: "" },
      permanent: { address: "", city: "", state: "", pin: "" }
    },
    education: { ssc: "", hsc: "", degree: "" },
    bankDetails: { accountName: "", accountNumber: "", ifsc: "", bankName: "" },
    identityDocs: { aadhar: "", pan: "", esic: "" },
    salaryDocs: { offerLetter: "", hikeLetter: "", separationLetter: "", payslips: "" }
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await employeeService.getProfile();
        if (data) {
          setProfileId(data.id);
          setFormData({
            firstName: data.firstName || "",
            lastName: data.lastName || "",
            email: data.email || "",
            personalEmail: data.personalEmail || "",
            phone: data.phone || "",
            employeeId: data.employeeId || "",
            department: data.department || "",
            designation: data.designation || "",
            dob: data.dob ? new Date(data.dob).toISOString().split('T')[0] : "",
            gender: data.gender || "",
            maritalStatus: data.maritalStatus || "",
            bloodGroup: data.bloodGroup || "",
            joiningDate: data.joiningDate ? new Date(data.joiningDate).toISOString().split('T')[0] : "",
            addresses: {
              current: data.addresses?.current || { address: "", city: "", state: "", pin: "" },
              permanent: data.addresses?.permanent || { address: "", city: "", state: "", pin: "" }
            },
            education: data.education || { ssc: "", hsc: "", degree: "" },
            bankDetails: data.bankDetails || { accountName: "", accountNumber: "", ifsc: "", bankName: "" },
            identityDocs: data.identityDocs || { aadhar: "", pan: "", esic: "" },
            salaryDocs: data.salaryDocs || { offerLetter: "", hikeLetter: "", separationLetter: "", payslips: "" }
          });
        }
      } catch (error) {
        console.error("Failed to fetch profile", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleNestedChange = (category: string, subCategory: string | null, field: string, value: string) => {
    setFormData((prev: any) => {
      const updated = { ...prev };
      if (subCategory) {
        if (!updated[category]) updated[category] = {};
        if (!updated[category][subCategory]) updated[category][subCategory] = {};
        updated[category][subCategory][field] = value;
      } else {
        if (!updated[category]) updated[category] = {};
        updated[category][field] = value;
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Convert dates back to ISO string for Prisma if needed
      const payload = { ...formData };
      if (payload.dob) payload.dob = new Date(payload.dob).toISOString();
      if (payload.joiningDate) payload.joiningDate = new Date(payload.joiningDate).toISOString();

      await employeeService.updateProfile(profileId, payload);
      router.push("/dashboard/profile");
      router.refresh();
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/profile" className="p-2 bg-muted/50 rounded-full hover:bg-muted transition-colors">
            <ArrowLeft size={20} className="text-muted-foreground" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Complete Your Profile</h1>
            <p className="text-muted-foreground text-sm">Update your personal, professional, and financial information.</p>
          </div>
        </div>
        <Button onClick={handleSubmit} disabled={saving} className="gap-2 px-6">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <div className="flex items-center gap-6 p-6 bg-card border border-border/60 rounded-xl shadow-sm">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary border-4 border-background shadow-sm">
          {formData.firstName?.charAt(0) || ""}{formData.lastName?.charAt(0) || ""}
        </div>
        <div>
          <h3 className="text-lg font-bold">Change Profile Picture</h3>
          <p className="text-sm text-muted-foreground mb-3">Upload a professional headshot</p>
          <Button variant="outline" size="sm" className="gap-2">
            <Upload size={14} /> Upload Image
          </Button>
        </div>
      </div>

      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="mb-6 bg-muted/50 p-1 border border-border/50 rounded-xl w-full justify-start overflow-x-auto flex-nowrap">
          <TabsTrigger value="personal" className="rounded-lg px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex gap-2">
            <User size={16} /> Personal Info
          </TabsTrigger>
          <TabsTrigger value="address" className="rounded-lg px-6 py-2.5 flex gap-2">
            <MapPin size={16} /> Address
          </TabsTrigger>
          <TabsTrigger value="education" className="rounded-lg px-6 py-2.5 flex gap-2">
            <GraduationCap size={16} /> Education
          </TabsTrigger>
          <TabsTrigger value="bank" className="rounded-lg px-6 py-2.5 flex gap-2">
            <Landmark size={16} /> Bank Details
          </TabsTrigger>
          <TabsTrigger value="documents" className="rounded-lg px-6 py-2.5 flex gap-2">
            <FileText size={16} /> Documents
          </TabsTrigger>
        </TabsList>

        <form onSubmit={handleSubmit}>
          {/* PERSONAL INFO TAB */}
          <TabsContent value="personal" className="space-y-6">
            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle>Personal Details</CardTitle>
                <CardDescription>Basic identification and contact details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name <span className="text-red-500">*</span></Label>
                    <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name <span className="text-red-500">*</span></Label>
                    <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Official Email <span className="text-red-500">*</span></Label>
                    <Input id="email" name="email" value={formData.email} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="personalEmail">Personal Email</Label>
                    <Input id="personalEmail" name="personalEmail" value={formData.personalEmail} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone <span className="text-red-500">*</span></Label>
                    <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input id="dob" name="dob" type="date" value={formData.dob} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select value={formData.gender} onValueChange={(val) => handleSelectChange('gender', val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maritalStatus">Marital Status</Label>
                    <Select value={formData.maritalStatus} onValueChange={(val) => handleSelectChange('maritalStatus', val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Single">Single</SelectItem>
                        <SelectItem value="Married">Married</SelectItem>
                        <SelectItem value="Divorced">Divorced</SelectItem>
                        <SelectItem value="Widowed">Widowed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Blood Group</Label>
                    <Select value={formData.bloodGroup} onValueChange={(val) => handleSelectChange('bloodGroup', val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle>Employment Details</CardTitle>
                <CardDescription>Company specific employment details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="employeeId">Employee ID <span className="text-red-500">*</span></Label>
                    <Input id="employeeId" name="employeeId" value={formData.employeeId} onChange={handleChange} required disabled className="bg-muted" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department <span className="text-red-500">*</span></Label>
                    <Select value={formData.department} onValueChange={(val) => handleSelectChange('department', val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Human Resource">Human Resource</SelectItem>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Sales">Sales</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                        <SelectItem value="Management">Management</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="designation">Designation <span className="text-red-500">*</span></Label>
                    <Input id="designation" name="designation" value={formData.designation} onChange={handleChange} required placeholder="e.g. Founder, Developer" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="joiningDate">Joining Date</Label>
                    <Input id="joiningDate" name="joiningDate" type="date" value={formData.joiningDate} onChange={handleChange} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ADDRESS TAB */}
          <TabsContent value="address" className="space-y-6">
            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle>Current Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <Label>Street Address</Label>
                    <Input value={formData.addresses.current.address} onChange={(e) => handleNestedChange('addresses', 'current', 'address', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input value={formData.addresses.current.city} onChange={(e) => handleNestedChange('addresses', 'current', 'city', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>State</Label>
                    <Input value={formData.addresses.current.state} onChange={(e) => handleNestedChange('addresses', 'current', 'state', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Postal Code</Label>
                    <Input value={formData.addresses.current.pin} onChange={(e) => handleNestedChange('addresses', 'current', 'pin', e.target.value)} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle>Permanent Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <Label>Street Address</Label>
                    <Input value={formData.addresses.permanent.address} onChange={(e) => handleNestedChange('addresses', 'permanent', 'address', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input value={formData.addresses.permanent.city} onChange={(e) => handleNestedChange('addresses', 'permanent', 'city', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>State</Label>
                    <Input value={formData.addresses.permanent.state} onChange={(e) => handleNestedChange('addresses', 'permanent', 'state', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Postal Code</Label>
                    <Input value={formData.addresses.permanent.pin} onChange={(e) => handleNestedChange('addresses', 'permanent', 'pin', e.target.value)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* EDUCATION TAB */}
          <TabsContent value="education" className="space-y-6">
            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle>Academic Qualifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6">
                  <div className="space-y-2">
                    <Label>SSC Details</Label>
                    <Input value={formData.education.ssc} onChange={(e) => handleNestedChange('education', null, 'ssc', e.target.value)} placeholder="School Name, Year of Passing, Percentage" />
                  </div>
                  <div className="space-y-2">
                    <Label>HSC / Diploma Details</Label>
                    <Input value={formData.education.hsc} onChange={(e) => handleNestedChange('education', null, 'hsc', e.target.value)} placeholder="College Name, Year of Passing, Percentage" />
                  </div>
                  <div className="space-y-2">
                    <Label>Degree Details</Label>
                    <Input value={formData.education.degree} onChange={(e) => handleNestedChange('education', null, 'degree', e.target.value)} placeholder="University Name, Degree, Year of Passing" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* BANK DETAILS TAB */}
          <TabsContent value="bank" className="space-y-6">
            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle>Financial Information</CardTitle>
                <CardDescription>Bank details for salary processing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Account Holder Name</Label>
                    <Input value={formData.bankDetails.accountName} onChange={(e) => handleNestedChange('bankDetails', null, 'accountName', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Bank Name</Label>
                    <Input value={formData.bankDetails.bankName} onChange={(e) => handleNestedChange('bankDetails', null, 'bankName', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Account Number</Label>
                    <Input value={formData.bankDetails.accountNumber} onChange={(e) => handleNestedChange('bankDetails', null, 'accountNumber', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>IFSC Code</Label>
                    <Input value={formData.bankDetails.ifsc} onChange={(e) => handleNestedChange('bankDetails', null, 'ifsc', e.target.value)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* DOCUMENTS TAB */}
          <TabsContent value="documents" className="space-y-6">
            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle>Identity Documents</CardTitle>
                <CardDescription>Official identification document references</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label>Aadhar Number</Label>
                    <Input value={formData.identityDocs.aadhar} onChange={(e) => handleNestedChange('identityDocs', null, 'aadhar', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>PAN Card Number</Label>
                    <Input value={formData.identityDocs.pan} onChange={(e) => handleNestedChange('identityDocs', null, 'pan', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>ESIC Number</Label>
                    <Input value={formData.identityDocs.esic} onChange={(e) => handleNestedChange('identityDocs', null, 'esic', e.target.value)} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle>Salary Documents</CardTitle>
                <CardDescription>Employment document references</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Offer Letter Reference</Label>
                    <Input value={formData.salaryDocs.offerLetter} onChange={(e) => handleNestedChange('salaryDocs', null, 'offerLetter', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Hike Letter Reference</Label>
                    <Input value={formData.salaryDocs.hikeLetter} onChange={(e) => handleNestedChange('salaryDocs', null, 'hikeLetter', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Separation Letter Reference</Label>
                    <Input value={formData.salaryDocs.separationLetter} onChange={(e) => handleNestedChange('salaryDocs', null, 'separationLetter', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Payslips Reference</Label>
                    <Input value={formData.salaryDocs.payslips} onChange={(e) => handleNestedChange('salaryDocs', null, 'payslips', e.target.value)} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-end mt-8">
              <Button type="button" onClick={handleSubmit} disabled={saving} className="gap-2 px-8 py-6 text-lg w-full md:w-auto">
                {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                {saving ? "Saving..." : "Save and Finish"}
              </Button>
            </div>
          </TabsContent>
        </form>
      </Tabs>
    </div>
  );
}
