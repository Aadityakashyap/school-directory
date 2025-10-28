"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import axios from "axios";
import Input from "./Input";
import FileDropzone from "./FileDropzone";

const SchoolForm = () => {
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      address: "",
      city: "",
      state: "",
      contact: "",
      email_id: "",
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      let imageUrl = null;

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);
        const uploadRes = await axios.post("/api/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        imageUrl = uploadRes.data.url;
      }

      await axios.post("/api/schools", { ...data, image: imageUrl });

      setDone(true);
      reset();
      setImageFile(null);
      setTimeout(() => setDone(false), 3000);
    } catch (err) {
      alert("Failed to save. Check DB and server logs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      <Input
        label="School name"
        name="name"
        register={register("name", {
          required: "Name is required",
        })}
        placeholder="e.g., City Public School"
        error={errors.name}
      />
      <Input
        label="Email"
        name="email_id"
        type="email"
        register={register("email_id", {
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Invalid email address",
          },
        })}
        placeholder="school@example.com"
        error={errors.email_id}
      />
      <Input
        label="Address"
        name="address"
        register={register("address", { required: "Address is required" })}
        placeholder="123, Main Road"
        error={errors.address}
      />
      <Input
        label="City"
        name="city"
        register={register("city", { required: "City is required" })}
        placeholder="Lucknow"
        error={errors.city}
      />
      <Input
        label="State"
        name="state"
        register={register("state", { required: "State is required" })}
        placeholder="Uttar Pradesh"
        error={errors.state}
      />
      <Input
        label="Contact"
        name="contact"
        register={register("contact", {
          required: "Contact is required",
          pattern: {
            value: /^[0-9+\-\s]{7,20}$/,
            message: "Invalid contact number",
          },
        })}
        placeholder="+91 98765 43210"
        error={errors.contact}
      />
      <div className="md:col-span-2">
        <FileDropzone onFileSelected={setImageFile} />
      </div>

      <div className="md:col-span-2 flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-5 py-2 transition disabled:opacity-60"
        >
          {loading ? "Saving..." : "Add school"}
        </button>
        {done && (
          <span className="text-emerald-400 text-sm">Saved successfully!</span>
        )}
      </div>
    </form>
  );
};

export default SchoolForm;
