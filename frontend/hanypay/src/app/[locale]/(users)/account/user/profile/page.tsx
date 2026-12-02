"use client"

import ChangePassword from "@/components/account/ChangePassword";
import UserDetail from "@/components/account/UserDetail";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"


const Profile = () => {

    return (
        <div>
            <Tabs defaultValue="account" className="max-w-[500px]">
                <TabsList className="bg-slate-100">
                    <TabsTrigger value="account" className="lg:min-w-[200px]">Account</TabsTrigger>
                    <TabsTrigger value="kycVerification" className="lg:min-w-[200px]">KYC Verification</TabsTrigger>
                    <TabsTrigger value="changePassword" className="lg:min-w-[200px]">Change Password</TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                    <div>
                        <UserDetail />
                    </div>
                </TabsContent>
                <TabsContent value="kycVerification">Make changes to your KYC Verification here.</TabsContent>
                <TabsContent value="changePassword">
                    <ChangePassword />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default Profile;