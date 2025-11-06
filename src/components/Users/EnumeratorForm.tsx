import { useEffect, useState } from "react";
import {
  MdKeyboardArrowRight,
  MdKeyboardArrowDown,
  MdRefresh,
} from "react-icons/md";
import axios from "axios";
import toast from "react-hot-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  useGetLgas,
  useGetSettlements,
  useGetStates,
  useGetWards,
} from "@/queries/national";
import { useCreateEnumerator, useGenerateUserId } from "@/queries/users";
import { IEnumeratorAccountDTO } from "@/interfaces/requests/user.interface";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enumeratorSchema } from "@/validation/users";
import { z } from "zod";
import SelectedOptionBox from "../national/ui/SelectedOptionBox";
import { FormInput } from "../common/ui/FormInput";
import { FormError } from "../common/ui/FormError";
import { FormSelect } from "../common/ui/FormSelect";
import { FormMultiSelect } from "../common/ui/FormMultiSelect";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
type FormData = z.infer<typeof enumeratorSchema>;

export default function EnumeratorForm() {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(enumeratorSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      gender: "Male",
      userId: "",
      teamcode: "",
      state: "",
      lga: "",
      ward: "",
      settlement: [],
      password: "",
      confirmPassword: "",
    },
  });
  const state = watch("state");
  const lga = watch("lga");
  const ward = watch("ward");
  watch("userId");
  const watchedSettlement = watch("settlement") ?? [];

  const { states, isLoadingStates } = useGetStates();
  const { lgas } = useGetLgas({ state: state, isEnabled: !!state });
  const { wards } = useGetWards({
    state: state,
    lga: lga,
    isEnabled: !!state && !!lga,
  });
  const { settlements } = useGetSettlements({
    state: state,
    lga: lga,
    ward: ward,
    isEnabled: !!state && !!lga && !!ward,
  });

  useEffect(() => {
    if (states && states.length > 0 && !state) {
      setValue("state", states[0]);
    }
  }, [states]);
  const { generatingUserId, regenerate, userId } = useGenerateUserId({});

  useEffect(() => {
    setValue("lga", "");
    setValue("ward", "");
    setValue("settlement", []);
  }, [state, setValue]);

  useEffect(() => {
    setValue("ward", "");
    setValue("settlement", []);
  }, [lga, setValue]);

  useEffect(() => {
    setValue("settlement", []);
  }, [ward, setValue]);

  const { createEnumerator, creatingEnumerator } = useCreateEnumerator({
    resetFormData: () => reset(),
  });

  const generateUserId = () => {
    regenerate();
    if (!generatingUserId) {
      setValue("userId", userId ?? "");
    }
  };

  const onSubmit = async (data: FormData) => {
    const payload: IEnumeratorAccountDTO = {
      userId: data.userId,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      gender: data.gender,
      state: data.state,
      teamCode: data.teamcode,
      lga: data.lga,
      ward: data.ward,
      settlement: data.settlement,
      password: data.password,
    };
    createEnumerator(payload);
  };
  return (
    <div className="max-w-7xl mx-auto bg-white p-8 shadow-md rounded-lg flex flex-col items-center">
      <div className="relative w-full mb-6 flex items-center">
        <h2 className="absolute left-1/2 transform -translate-x-1/2 text-2xl font-semibold text-[#3B4250]">
          Create Account
        </h2>

        <div className="ml-auto flex gap-4">
          <button className="inline-flex text-base items-center whitespace-nowrap text-primary font-normal cursor-pointer">
            Bulk Upload
          </button>
          <button className="inline-flex items-center whitespace-nowrap bg-primary text-[#FEFEFE] px-4 py-2 rounded-lg cursor-pointer">
            Download Sample CSV
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 justify-center"
      >
        {/* First Name */}
        <Controller
          name="firstName"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FormInput
              label="Enumerator/Data Clerk First Name"
              field={field}
              error={errors.firstName}
            />
          )}
        />

        {/* Last Name */}
        <Controller
          name="lastName"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FormInput
              label="Enumerator/Data Clerk Last Name"
              field={field}
              error={errors.lastName}
            />
          )}
        />

        {/* Phone Number */}
        <Controller
          name="phone"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FormInput
              label="Phone Number"
              field={field}
              error={errors.phone}
            />
          )}
        />

        {/* Gender */}
        <Controller
          name="gender"
          control={control}
          defaultValue="Male"
          render={({ field }) => (
            <FormSelect
              label="Gender"
              options={["Male", "Female"]}
              field={field}
              error={errors.gender}
            />
          )}
        />

        {/* User ID (readonly + refresh) */}
        <Controller
          name="userId"
          control={control}
          // defaultValue={userId}
          render={({ field }) => (
            <div className="flex flex-col">
              <label className="">
                User ID <span className="text-red-500">*</span>
              </label>
              <div className="rounded-md border border-gray-300 p-2 flex items-center  h-[53px]">
                <p className="flex-1">{field.value}</p>
                <div
                  className="flex items-center cursor-pointer"
                  onClick={generateUserId}
                >
                  <MdRefresh
                    size={20}
                    className={`text-gray-500 hover:text-primary ${
                      generatingUserId ? "animate-spin" : ""
                    }`}
                  />
                </div>
              </div>
              {errors.userId && <FormError error={errors.userId} />}
            </div>
          )}
        />

        {/* Team Code */}
        <Controller
          name="teamcode"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FormInput
              label="Team Code"
              field={field}
              error={errors.teamcode}
            />
          )}
        />

        {/* State */}
        <Controller
          name="state"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FormSelect
              label="State"
              options={states || []}
              field={field}
              error={errors.state}
            />
          )}
        />

        {/* LGA */}
        <Controller
          name="lga"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FormSelect
              label="LGA"
              options={lgas || []}
              field={field}
              error={errors.lga}
            />
          )}
        />

        {/* Ward */}
        <Controller
          name="ward"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FormSelect
              label="Ward"
              options={wards || []}
              field={field}
              error={errors.ward}
            />
          )}
        />

        {/* Settlement (Multi-select) */}
        <Controller
          name="settlement"
          control={control}
          defaultValue={[]}
          render={({ field }) => (
            <FormMultiSelect
              label="Settlement"
              options={settlements || []}
              field={field}
              error={errors.settlement && errors.settlement[0]}
            />
          )}
        />

        {/* Password */}
        <Controller
          name="password"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FormInput
              label="Password"
              type="password"
              field={field}
              error={errors.password}
            />
          )}
        />

        {/* Confirm Password */}
        <Controller
          name="confirmPassword"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <FormInput
              label="Confirm Password"
              type="password"
              field={field}
              error={errors.confirmPassword}
            />
          )}
        />
        <div className="flex items-center justify-center col-span-2">
          <button
            type="submit"
            disabled={creatingEnumerator}
            className="w-[462px] h-[56px] mt-6 bg-primary text-[#FEFEFE] py-3 rounded-lg text-lg font-medium flex items-center justify-center gap-2 cursor-pointer disabled:bg-primary/70 disabled:cursor-not-allowed"
          >
            {creatingEnumerator ? "Creating Account..." : "Create Account"}
            <MdKeyboardArrowRight size={24} />
          </button>
        </div>
      </form>
    </div>
  );
}
