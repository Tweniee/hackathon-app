"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./RegistrationModal.module.css";

import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { useAuth } from "../auth/AuthProvider";
import { useApi } from "@/hooks/useApi";
import toast from "react-hot-toast";
/* ------------------ VALIDATION SCHEMA ------------------ */
const emailRegex = /^[A-Za-z0-9._%+-]+@etihad\.ae$/;

const schema = yup.object().shape({
  leaderPhone: yup.string().required("Phone number is required"),
  teamName: yup.string().required("Team name is required"),
  teamMembers: yup
    .array()
    .of(
      yup.object().shape({
        name: yup.string().required("Full name is required"),
        email: yup
          .string()
          .required("Work email is required")
          .matches(emailRegex, "Must be an @etihad.ae email"),
        phone: yup.string().required("Phone number is required"),
        github: yup.string().nullable(),
      })
    )
    .min(1, "Add at least 1 team member")
    .max(6, "You can add up to 6 team members"),
});

/* -------------------------------------------------------- */

export default function RegistrationModal({ open, onClose }) {
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const { userName, userEmail } = useAuth();
  const { apiFetch } = useApi();

  /* ------------------ FORM ------------------ */
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid },
    reset,
    setValue,
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "all",
    reValidateMode: "all",

    defaultValues: {
      leaderName: "",
      leaderEmail: "",
      leaderPhone: "",
      leaderGithub: "",
      teamName: "",
      // minimum 1 team member
      teamMembers: [{ name: "", email: "", phone: "", github: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "teamMembers",
  });

  // NEW: team name availability check state
  const [teamNameChecking, setTeamNameChecking] = useState(false);
  const [teamNameTaken, setTeamNameTaken] = useState(false);

  /* Load MSAL leader name + email whenever modal opens */
  useEffect(() => {
    if (open) {
      setValue("leaderName", userName ?? "Abhishek Upadhyay");
      setValue("leaderEmail", userEmail ?? "eyabhisheku@etihad.ae");
    } else {
      reset();
    }
  }, [open, userName, userEmail, setValue, reset]);

  useEffect(() => {
    console.log("Auth changed:", { userName, userEmail });
  }, [userName, userEmail]);

  /* NEW: watch teamName and check availability with debounce */
  const teamName = useWatch({
    control,
    name: "teamName",
  });

  // Throttle + debounce refs
  const lastCallRef = useRef(0);
  const debounceRef = useRef(null);
  const lastCheckedNameRef = useRef("");

  useEffect(() => {
    if (!open) return;
    const name = (teamName || "").trim();

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }

    if (!name) {
      setTeamNameTaken(false);
      setTeamNameChecking(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setTeamNameChecking(true);
      const now = Date.now();

      if (now - lastCallRef.current < 200) {
        setTeamNameChecking(false);
        return;
      }

      if (lastCheckedNameRef.current === name) {
        setTeamNameChecking(false);
        return;
      }

      lastCallRef.current = now;
      lastCheckedNameRef.current = name;

      try {
        const res = await apiFetch(
          `/api/v1/team/search/${encodeURIComponent(name)}`,
          { method: "GET" }
        );
        const data = typeof res?.json === "function" ? await res.json() : res;

        const isTaken = !data.data.isAvailable;

        setTeamNameTaken(isTaken);
      } catch {
        setTeamNameTaken(false);
      } finally {
        setTeamNameChecking(false);
      }
    }, 200);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
        debounceRef.current = null;
      }
    };
  }, [open, teamName]);

  /* ------------------ SUBMIT HANDLER ------------------ */
  const onSubmit = async (form) => {
    setApiError("");
    setSuccess(false);
    setLoading(true);

    try {
      const toGithubUri = (val) => {
        if (!val) return "";
        const trimmed = val.trim();
        try {
          const url = new URL(trimmed);
          return url.href;
        } catch {
          const normalized = trimmed.replace(/^github\.com\//i, "");
          return `https://github.com/${normalized}`;
        }
      };
      // leader is always 1 (from the leader fields)
      const leader = {
        phoneNumber: form.leaderPhone,
        full_name: form.leaderName,
        email: form.leaderEmail,
        github: toGithubUri(form.leaderGithub) || "",
        is_leader: true,
        is_verified: true,
        role: "Team Lead",
      };

      // 1-6 team members
      const members = form.teamMembers.map((m) => ({
        phoneNumber: m.phone,
        full_name: m.name,
        email: m.email,
        github: toGithubUri(m.github),
        is_leader: false,
        is_verified: false,
        role: "Team Member",
      }));

      const payload = {
        team_name: form.teamName,
        team: [leader, ...members],
      };

      const response = await apiFetch("/api/v1/team", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (response.error) {
        setApiError(response.error.message || response.error || "Something went wrong.");
        //toast.error(response.error.message || response.error || "Something went wrong.");
        return;
      }
      //toast.success("Team registered successfully");
      setSuccess(true);

      setTimeout(() => {
        reset();
        setSuccess(false);
        onClose();
      }, 2000);
    } catch (err) {
      console.error(err);
      setApiError("A server error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const errorClass = (err) => (err ? styles.errorField : "");

  if (!open) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.modalContent}>
            <button
              type="button"
              className={styles.closeBtn}
              style={{ color: "#111827" }}
              aria-label="Close registration modal"
              onClick={() => {
                reset();
                onClose();
              }}
            >
              ✕
            </button>

            <h2
              className={styles.title}
              style={{ color: "#111827", opacity: 1 }}
            >
              Team Registration
            </h2>
            <p className={styles.subtitle}>
              Provide team details and member information to complete your registration.
            </p>

            {apiError && (
              <div className={styles.errorBanner} role="alert">
                ❌ {apiError}
              </div>
            )}

            {success && (
              <div className={styles.successBanner} role="status">
                Your team has been registered successfully.
              </div>
            )}

            {/* ---------------- TEAM LEADER ---------------- */}
            <div className={styles.section}>
              <h3
                className={styles.sectionTitle}
                style={{ color: "#111827", opacity: 1 }}
              >
                Team Information
              </h3>

              <div className={styles.twoCol}>
                {/* Team Name */}
                <div className={`${styles.floatingInput} ${styles.fullWidth}`}>
                  <input
                    placeholder=" "
                    type="text"
                    {...register("teamName")}
                    aria-invalid={!!errors.teamName || teamNameTaken}
                    className={errorClass(errors.teamName)}
                    style={{ color: "#111827" }}
                  />
                  <label>Team Name*</label>
                  {teamNameChecking && (
                    <p className={styles.helper}>Checking availability…</p>
                  )}
                  {teamNameTaken && (
                    <p className={styles.error}>Team name is already taken</p>
                  )}
                  {errors.teamName && (
                    <p className={styles.error}>{errors.teamName.message}</p>
                  )}
                </div>
                <div className={styles.floatingInput}>
                  <input
                    placeholder=" "
                    type="text"
                    {...register("leaderName")}
                    readOnly
                    aria-readonly="true"
                    className={styles.disabledInput}
                  />
                  <label>Team Lead Full Name*</label>
                </div>

                {/* Leader Email */}
                <div className={styles.floatingInput}>
                  <input
                    placeholder=" "
                    type="email"
                    {...register("leaderEmail")}
                    readOnly
                    aria-readonly="true"
                    className={styles.disabledInput}
                  />
                  <label>Team Lead Work Email*</label>
                </div>

                {/* Phone */}
                <div className={styles.floatingInput}>
                  <input
                    placeholder=" "
                    type="tel"
                    {...register("leaderPhone")}
                    aria-invalid={!!errors.leaderPhone}
                    className={errorClass(errors.leaderPhone)}
                    style={{ color: "#111827" }}
                  />
                  <label>Team Lead Phone Number*</label>
                  {errors.leaderPhone && (
                    <p className={styles.error}>{errors.leaderPhone.message}</p>
                  )}
                </div>

                {/* Github */}
                <div className={styles.floatingInput}>
                  <input
                    placeholder=" "
                    type="text"
                    {...register("leaderGithub")}
                    style={{ color: "#111827" }}
                  />
                  <label>Org GitHub</label>
                </div>
              </div>
            </div>

            {/* ---------------- TEAM MEMBERS ---------------- */}
            <div className={styles.section}>
              <div className={styles.memberHeader}>
                <h3
                  className={styles.sectionTitle}
                  style={{ color: "#111827", opacity: 1 }}
                >
                  Team Members ({fields.length}/6)
                </h3>

                {fields.length < 6 && (
                  <button
                    type="button"
                    style={{ color: "#111827", opacity: 1 }}
                    className={styles.addBtn}
                    title="Add team member"
                    onClick={() =>
                      append({ name: "", email: "", phone: "", github: "" })
                    }
                  >
                    Add Member
                  </button>
                )}
              </div>

              {fields.map((field, index) => (
                <div key={field.id} className={styles.memberBox}>
                  <div
                    className={styles.memberRow}
                    style={{ color: "#111827", opacity: 1 }}
                  >
                    <strong>Team Member {index + 1}</strong>

                    {fields.length > 1 && (
                      <button
                        type="button"
                        className={styles.removeBtn}
                        style={{ color: "#111827", opacity: 1 }}
                        title={`Remove Team Member ${index + 1}`}
                        onClick={() => remove(index)}
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className={styles.twoCol}>
                    {/* Member Name */}
                    <div className={styles.floatingInput}>
                      <input
                        placeholder=" "
                        type="text"
                        {...register(`teamMembers.${index}.name`)}
                        aria-invalid={!!errors.teamMembers?.[index]?.name}
                        className={errorClass(
                          errors.teamMembers?.[index]?.name
                        )}
                        style={{ color: "#111827" }}
                      />
                      <label>Full Name*</label>
                      {errors.teamMembers?.[index]?.name && (
                        <p className={styles.error}>
                          {errors.teamMembers[index].name.message}
                        </p>
                      )}
                    </div>

                    {/* Member Email */}
                    <div className={styles.floatingInput}>
                      <input
                        placeholder=" "
                        type="email"
                        {...register(`teamMembers.${index}.email`)}
                        aria-invalid={!!errors.teamMembers?.[index]?.email}
                        className={errorClass(
                          errors.teamMembers?.[index]?.email
                        )}
                        style={{ color: "#111827" }}
                      />
                      <label>Work Email*</label>
                      {errors.teamMembers?.[index]?.email && (
                        <p className={styles.error}>
                          {errors.teamMembers[index].email.message}
                        </p>
                      )}
                    </div>

                    {/* Member Phone */}
                    <div className={styles.floatingInput}>
                      <input
                        placeholder=" "
                        type="tel"
                        {...register(`teamMembers.${index}.phone`)}
                        aria-invalid={!!errors.teamMembers?.[index]?.phone}
                        className={errorClass(
                          errors.teamMembers?.[index]?.phone
                        )}
                        style={{ color: "#111827" }}
                      />
                      <label>Phone Number*</label>
                      {errors.teamMembers?.[index]?.phone && (
                        <p className={styles.error}>
                          {errors.teamMembers[index].phone.message}
                        </p>
                      )}
                    </div>

                    {/* Github */}
                    <div className={styles.floatingInput}>
                      <input
                        placeholder=" "
                        type="text"
                        {...register(`teamMembers.${index}.github`)}
                        style={{ color: "#111827" }}
                      />
                      <label>GitHub</label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ---------------- FOOTER ---------------- */}
          <div className={styles.footer}>
            <span>
              By registering, you agree to our terms, conditions, and code of
              conduct.
            </span>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={
                !isValid ||
                fields.length < 1 || // minimum 1 team member
                loading ||
                teamNameTaken ||
                teamNameChecking
              }
            >
              {loading ? "Please wait…" : "Submit Registration"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
