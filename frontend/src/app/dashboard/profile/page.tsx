"use client";

import { useEffect, useState, useCallback } from "react";
import { employeeService } from "@/services/employeeService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  Mail, Phone, Calendar, Heart, Droplet, Clock, DollarSign, 
  Building, Briefcase, CalendarDays, Code, MessageSquare,
  FileText, CreditCard, Landmark, GraduationCap, MapPin, Edit3,
  TrendingUp, Receipt
} from "lucide-react";

const InfoRow = ({ icon: Icon, label, value }: { icon: any, label: string, value: string | null }) => (
  <div className="flex items-start gap-3 py-2 border-b border-border/50 last:border-0">
    <div className="mt-0.5 text-muted-foreground">
      <Icon size={16} strokeWidth={2} />
    </div>
    <div className="flex-1">
      <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
      <p className="text-sm font-medium">{value || "Not provided"}</p>
    </div>
  </div>
);

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    try {
      const data = await employeeService.getProfile();
      setProfile(data);
    } catch (error) {
      console.error("Failed to fetch profile", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <div className="grid md:grid-cols-3 gap-6">
          <Skeleton className="h-[600px] rounded-xl" />
          <Skeleton className="md:col-span-2 h-[600px] rounded-xl" />
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Profile Not Found</h2>
          <p className="text-muted-foreground mt-2">No employee profile is linked to your account.</p>
        </div>
      </div>
    );
  }

  const getInitials = (first: string, last: string) => `${first?.charAt(0)}${last?.charAt(0)}`.toUpperCase();

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* LEFT PANEL */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-6">
          {/* Main ID Card */}
          <Card className="border-border shadow-sm overflow-hidden relative">
            <Link href="/dashboard/profile/edit" className="absolute top-4 right-4 p-2 bg-muted/50 rounded-full hover:bg-muted transition-colors">
              <Edit3 size={16} className="text-muted-foreground" />
            </Link>
            <CardContent className="pt-8 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary mb-4 border-4 border-background shadow-sm">
                {getInitials(profile.firstName, profile.lastName)}
              </div>
              <h2 className="text-xl font-bold text-foreground">
                {profile.firstName} {profile.lastName}
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                {profile.designation || "N/A"} ({profile.employeeId})
              </p>
              <div className="flex gap-2">
                <Badge variant={profile.status === 'Active' ? 'default' : 'secondary'} className="bg-green-500/10 text-green-600 hover:bg-green-500/20 shadow-none border-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 mr-1.5"></span>
                  {profile.status}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Basic Information */}
          <Card className="border-border shadow-sm">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="text-base">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-1">
              <InfoRow icon={Mail} label="Official Email" value={profile.email} />
              <InfoRow icon={Mail} label="Personal Email" value={profile.personalEmail} />
              <InfoRow icon={Phone} label="Phone" value={profile.phone} />
              <InfoRow icon={Calendar} label="Date of Birth" value={profile.dob ? new Date(profile.dob).toLocaleDateString() : "N/A"} />
              <InfoRow icon={Heart} label="Gender" value={profile.gender} />
              <InfoRow icon={Heart} label="Marital Status" value={profile.maritalStatus} />
              <InfoRow icon={Droplet} label="Blood Group" value={profile.bloodGroup} />
              <InfoRow icon={Clock} label="Hire Type" value={profile.type === 'Not provided' ? null : profile.type} />
              <InfoRow icon={DollarSign} label="Salary" value={profile.salary} />
              <InfoRow icon={Building} label="Department" value={profile.department === 'N/A' ? "N/A" : profile.department || "N/A"} />
              <InfoRow icon={Briefcase} label="Designation" value={profile.designation === 'N/A' ? "N/A" : profile.designation || "N/A"} />
              <InfoRow icon={CalendarDays} label="Joining Date" value={profile.joiningDate ? new Date(profile.joiningDate).toLocaleDateString() : "N/A"} />
              <InfoRow icon={Code} label="Hard Skill" value={profile.hardSkill} />
              <InfoRow icon={MessageSquare} label="Soft Skill" value={profile.softSkill} />
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card className="border-border shadow-sm">
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="text-base">Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="relative pl-4 border-l border-primary/30 pb-4">
                <div className="absolute top-0 left-[-4px] w-2 h-2 rounded-full bg-primary" />
                <p className="text-xs text-primary font-medium mb-1">{new Date(profile.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                <p className="text-sm text-foreground">Profile created for {profile.firstName} {profile.lastName}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:col-span-8 xl:col-span-9">
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="mb-6 bg-muted/50 p-1 border border-border/50 rounded-xl">
              <TabsTrigger value="personal" className="rounded-lg px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Personal</TabsTrigger>
              <TabsTrigger value="professional" className="rounded-lg px-6 py-2.5">Professional</TabsTrigger>
              <TabsTrigger value="salary" className="rounded-lg px-6 py-2.5">Salary</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-6 mt-0">
              
              {/* Identity Documents */}
              <div className="bg-card border border-border/60 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold mb-1">Identity Documents</h3>
                <p className="text-sm text-muted-foreground mb-6">Official identification documents</p>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="border border-purple-200 dark:border-purple-900/50 rounded-xl p-4 bg-purple-50/50 dark:bg-purple-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/40 rounded-lg text-purple-600 dark:text-purple-400">
                        <CreditCard size={20} />
                      </div>
                      <h4 className="font-semibold text-sm">Aadhar Card</h4>
                    </div>
                    <p className="text-muted-foreground text-sm pl-12">{profile.identityDocs?.aadhar || "Not provided"}</p>
                  </div>
                  
                  <div className="border border-blue-200 dark:border-blue-900/50 rounded-xl p-4 bg-blue-50/50 dark:bg-blue-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
                        <FileText size={20} />
                      </div>
                      <h4 className="font-semibold text-sm">PAN Card</h4>
                    </div>
                    <p className="text-muted-foreground text-sm pl-12">{profile.identityDocs?.pan || "Not provided"}</p>
                  </div>

                  <div className="border border-emerald-200 dark:border-emerald-900/50 rounded-xl p-4 bg-emerald-50/50 dark:bg-emerald-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-emerald-100 dark:bg-emerald-900/40 rounded-lg text-emerald-600 dark:text-emerald-400">
                        <FileText size={20} />
                      </div>
                      <h4 className="font-semibold text-sm">ESIC</h4>
                    </div>
                    <p className="text-muted-foreground text-sm pl-12">{profile.identityDocs?.esic || "Not provided"}</p>
                  </div>
                </div>
              </div>

              {/* Addresses */}
              <div className="bg-card border border-border/60 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold mb-1">Addresses</h3>
                <p className="text-sm text-muted-foreground mb-6">Residential information</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Current Address */}
                  <div className="border border-border rounded-xl p-5 bg-muted/20">
                    <div className="flex items-center gap-2 mb-4 text-primary">
                      <MapPin size={18} />
                      <h4 className="font-semibold">Current Address</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">Address</span>
                        <span className="text-sm font-medium">{profile.addresses?.current?.address || "Not provided"}</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">City</span>
                        <span className="text-sm font-medium">{profile.addresses?.current?.city || "Not provided"}</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">State</span>
                        <span className="text-sm font-medium">{profile.addresses?.current?.state || "Not provided"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Postal Code</span>
                        <span className="text-sm font-medium">{profile.addresses?.current?.pin || "Not provided"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Permanent Address */}
                  <div className="border border-border rounded-xl p-5 bg-muted/20">
                    <div className="flex items-center gap-2 mb-4 text-purple-600">
                      <MapPin size={18} />
                      <h4 className="font-semibold">Permanent Address</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">Address</span>
                        <span className="text-sm font-medium">{profile.addresses?.permanent?.address || "Not provided"}</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">City</span>
                        <span className="text-sm font-medium">{profile.addresses?.permanent?.city || "Not provided"}</span>
                      </div>
                      <div className="flex justify-between border-b border-border/50 pb-2">
                        <span className="text-sm text-muted-foreground">State</span>
                        <span className="text-sm font-medium">{profile.addresses?.permanent?.state || "Not provided"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Postal Code</span>
                        <span className="text-sm font-medium">{profile.addresses?.permanent?.pin || "Not provided"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="bg-card border border-border/60 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold mb-1">Education</h3>
                <p className="text-sm text-muted-foreground mb-6">Academic qualifications</p>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="border border-purple-200 dark:border-purple-900/50 rounded-xl p-4 bg-purple-50/50 dark:bg-purple-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/40 rounded-lg text-purple-600 dark:text-purple-400">
                        <GraduationCap size={20} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">SSC</h4>
                        <p className="text-muted-foreground text-xs">{profile.education?.ssc || "Not provided"}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border border-blue-200 dark:border-blue-900/50 rounded-xl p-4 bg-blue-50/50 dark:bg-blue-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
                        <GraduationCap size={20} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">HSC/Diploma</h4>
                        <p className="text-muted-foreground text-xs">{profile.education?.hsc || "Not provided"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border border-emerald-200 dark:border-emerald-900/50 rounded-xl p-4 bg-emerald-50/50 dark:bg-emerald-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-emerald-100 dark:bg-emerald-900/40 rounded-lg text-emerald-600 dark:text-emerald-400">
                        <GraduationCap size={20} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Degree</h4>
                        <p className="text-muted-foreground text-xs">{profile.education?.degree || "Not provided"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bank Details */}
              <div className="bg-card border border-border/60 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold mb-1">Bank Details</h3>
                <p className="text-sm text-muted-foreground mb-6">Payment information</p>
                
                {!profile.bankDetails ? (
                  <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed border-border rounded-xl">
                    <div className="p-4 bg-muted rounded-full mb-3 text-muted-foreground">
                      <Landmark size={32} />
                    </div>
                    <p className="text-muted-foreground font-medium">No bank details have been provided yet</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="border border-border rounded-xl p-4 bg-muted/20">
                       <span className="text-sm text-muted-foreground block mb-1">Account Name</span>
                       <span className="font-medium">{profile.bankDetails?.accountName}</span>
                    </div>
                    <div className="border border-border rounded-xl p-4 bg-muted/20">
                       <span className="text-sm text-muted-foreground block mb-1">Account Number</span>
                       <span className="font-medium">{profile.bankDetails?.accountNumber}</span>
                    </div>
                    <div className="border border-border rounded-xl p-4 bg-muted/20">
                       <span className="text-sm text-muted-foreground block mb-1">IFSC Code</span>
                       <span className="font-medium">{profile.bankDetails?.ifsc}</span>
                    </div>
                    <div className="border border-border rounded-xl p-4 bg-muted/20">
                       <span className="text-sm text-muted-foreground block mb-1">Bank Name</span>
                       <span className="font-medium">{profile.bankDetails?.bankName}</span>
                    </div>
                  </div>
                )}
              </div>

            </TabsContent>

            <TabsContent value="professional">
              <div className="bg-card border border-border/60 rounded-xl p-10 shadow-sm text-center">
                <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold mb-2">Professional Details</h3>
                <p className="text-muted-foreground">This section is currently under development.</p>
              </div>
            </TabsContent>

            <TabsContent value="salary" className="space-y-6 mt-0">
              
              {!profile.salaryDocs && (
                <div className="bg-muted/50 border border-border rounded-xl p-4 flex items-center gap-3 text-muted-foreground">
                  <DollarSign size={20} className="opacity-50" />
                  <p className="text-sm font-medium">No salary information available</p>
                </div>
              )}

              <div className="bg-card border border-border/60 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold mb-1">Salary Documents</h3>
                <p className="text-sm text-muted-foreground mb-6">Confidential employment and compensation documents</p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="border border-blue-200 dark:border-blue-900/50 rounded-xl p-4 bg-blue-50/50 dark:bg-blue-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
                        <FileText size={20} />
                      </div>
                      <h4 className="font-semibold text-sm">Offer Letter</h4>
                    </div>
                    <p className="text-muted-foreground text-sm pl-12">{profile.salaryDocs?.offerLetter || "No document uploaded"}</p>
                  </div>
                  
                  <div className="border border-emerald-200 dark:border-emerald-900/50 rounded-xl p-4 bg-emerald-50/50 dark:bg-emerald-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-emerald-100 dark:bg-emerald-900/40 rounded-lg text-emerald-600 dark:text-emerald-400">
                        <TrendingUp size={20} />
                      </div>
                      <h4 className="font-semibold text-sm">Increase/Hike Letter</h4>
                    </div>
                    <p className="text-muted-foreground text-sm pl-12">{profile.salaryDocs?.hikeLetter || "No document uploaded"}</p>
                  </div>

                  <div className="border border-orange-200 dark:border-orange-900/50 rounded-xl p-4 bg-orange-50/50 dark:bg-orange-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-orange-100 dark:bg-orange-900/40 rounded-lg text-orange-600 dark:text-orange-400">
                        <FileText size={20} />
                      </div>
                      <h4 className="font-semibold text-sm">Separation Letter</h4>
                    </div>
                    <p className="text-muted-foreground text-sm pl-12">{profile.salaryDocs?.separationLetter || "No document uploaded"}</p>
                  </div>

                  <div className="border border-purple-200 dark:border-purple-900/50 rounded-xl p-4 bg-purple-50/50 dark:bg-purple-900/10">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/40 rounded-lg text-purple-600 dark:text-purple-400">
                        <Receipt size={20} />
                      </div>
                      <h4 className="font-semibold text-sm">Payslips</h4>
                    </div>
                    <p className="text-muted-foreground text-sm pl-12">{profile.salaryDocs?.payslips || "No payslips uploaded"}</p>
                  </div>
                </div>
              </div>
            </TabsContent>

          </Tabs>
        </div>

      </div>
    </div>
  );
}
