"use client";

import React, { useState } from "react";
import { CustomerProfile } from "headless-ui-components/Account";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import Image from "next/image";
import { useCustomer } from "@/hooks/useCustomer";
import { Alert } from "headless-ui-components/Utilities/Alert";
import { useRouter } from "nextjs-toploader/app";
import { ROUTES } from "@/constants/route";
import { useLocalization } from "@/contexts/LocalizationContext";
import OrdersListing from "@/components/Order/OrdersListing";
import { getStartEndDate } from "@/components/Order/helper";
import { useSEODetails } from "@/hooks/useSEODetails";
import ProfileSkeleton from "@/components/MyAccount/ProfileSkeleton";
import AddressLayout from "@/components/Address/AddressLayout";

const MyAccountDashboard = () => {
  const { localization } = useLocalization();
  const router = useRouter();
  const { customerInfo } = useCustomerInfo();
  const { isProfileImageUploading, handleProfileUpload, alert, clearAlert } =
    useCustomer();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string | null>(
    "LAST_30_DAYS"
  );
  const [date, setDate] = useState<{
    startDate: string;
    endDate: string;
  } | null>(activeFilter ? getStartEndDate(activeFilter) : null);
  const { setSEODetails } = useSEODetails();

  setSEODetails({
    metaTitle: localization.customer.account.dashboard,
    metaDescription: localization.customer.account.dashboard,
    metaKeywords: localization.customer.account.dashboard,
  });

  return (
    <div className="border rounded-lg p-4 lg:p-7">
      <div>
        <h3 className="text-xl lg:text-2xl 2xl:text-3xl font-medium border-b mb-4 lg:mb-7 pb-3 lg:pb-5">
          Dashboard
        </h3>
        {alert && (
          <Alert
            message={alert.message}
            type={alert.type}
            onClose={clearAlert}
          />
        )}
        <div className="border rounded-lg p-5 mb-7 md:mb-10 xl:mb-12">
          {isProfileImageUploading ? (
            <ProfileSkeleton />
          ) : (
            <CustomerProfile
              localization={{
                userProfile: localization.placeholders.userProfile,
                uploadProfile: localization.placeholders.uploadProfile,
                editLabel: localization.cart.edit,
                saveLabel: localization.general.save,
              }}
              customerInfo={customerInfo}
              ImageComponent={Image}
              onFormSubmit={handleProfileUpload}
              handleEdit={() => router.push(ROUTES.MYACCOUNT_INFORMATION)}
              defaultImage={"/images/user.svg"}
            />
          )}
        </div>
        <div className="mb-7 md:mb-10 xl:mb-12">
          <AddressLayout isDefault={1} />
        </div>
        <OrdersListing
          currentPage={currentPage}
          rowsPerPage={rowsPerPage}
          title={localization.customer.account.recentOrders}
          isForListing={false}
          searchTerm={searchTerm}
          date={date}
          activeFilter={activeFilter}
          setCurrentPage={setCurrentPage}
          setRowsPerPage={setRowsPerPage}
          setSearchTerm={setSearchTerm}
          setDate={setDate}
          setActiveFilter={setActiveFilter}
        />
      </div>
    </div>
  );
};

export default MyAccountDashboard;
