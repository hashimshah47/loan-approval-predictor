import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import Dropdown from "../../components/Dropdown/Dropdown";
import axios from "axios";

const loanFormSchema = z.object({
  person_age: z.number().min(18, "You must be at least 18"),
  person_income: z.number().min(0, "Income must be positive"),
  person_home_ownership: z.literal(["OWN", "MORTGAGE", "RENT"]),
  person_emp_length: z.number().min(0, "Income must be positive"),
  loan_intent: z.literal([
    "EDUCATION",
    "MEDICAL",
    "PERSONAL",
    "HOMEIMPROVEMENT",
    "VENTURE",
    "DEBTCONSOLIDATION",
  ]),
  loan_grade: z.literal(["A", "B", "C", "D", "E"]),
  loan_amnt: z.number().min(0, "Amount must be positive"),
  loan_int_rate: z.number().min(0, "Amount must be positive"),
  cb_person_default_on_file: z.literal(["Y", "N"]),
  cb_person_cred_hist_length: z.number().min(0, "Number must be above 0"),
});

type LoanFormData = z.infer<typeof loanFormSchema>;

const Dashboard: React.FC = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoanFormData>({
    resolver: zodResolver(loanFormSchema),
  });
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<number>();
  const [riskScore, setRiskScore] = useState<number>();

  const onSubmit = async (data: LoanFormData) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        loan_percent_income: data.loan_amnt / data.person_income,
      };
      const response = await axios.post(
        "http://localhost:5050/predict",
        payload
      );
      if (response.status === 200) {
        console.log(response);
        setPrediction(response.data.prediction);
        setRiskScore(response.data.risk_score);
        setLoading(false);
        // console.log(response.data.user.full_name)
        // Handle redirect or auth here
      }
    } catch (err: any) {
      const msg =
        err.response?.data?.message || "Incorrect Username or Password";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#5757c2] to-[#f0f4ff] p-8 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white p-10 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold mb-6 text-[#374151]">
          Welcome to your APLAP Dashboard 👋
        </h1>
        <p className="mb-10 text-gray-600">
          Enter your details to see if you qualify for a loan.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <Input
            register={register}
            errors={errors}
            type="number"
            id="person_age"
            label={"Age"}
          />
          <Input
            register={register}
            errors={errors}
            type={"number"}
            id="person_income"
            label={"Annual Income ($)"}
          />
          <Input
            register={register}
            errors={errors}
            type={"number"}
            id="loan_amnt"
            label={"Loan Amount ($)"}
          />
          <Input
            register={register}
            errors={errors}
            type={"number"}
            id="loan_int_rate"
            label={"Interest Rate"}
          />
          <Input
            register={register}
            errors={errors}
            type={"number"}
            id="person_emp_length"
            label={"Employment Length"}
          />
          <Input
            register={register}
            errors={errors}
            type={"number"}
            id="cb_person_cred_hist_length"
            label={"Credit History Length"}
          />
          <Dropdown
            register={register}
            errors={errors}
            options={["OWN", "MORTGAGE", "RENT"]}
            id="person_home_ownership"
            label={"Home Ownership"}
          />
          <Dropdown
            register={register}
            errors={errors}
            options={[
              "EDUCATION",
              "MEDICAL",
              "PERSONAL",
              "HOMEIMPROVEMENT",
              "VENTURE",
              "DEBTCONSOLIDATION",
            ]}
            id="loan_intent"
            label={"Loan Intent"}
          />
          <Dropdown
            register={register}
            errors={errors}
            options={["A", "B", "C", "D", "E"]}
            id="loan_grade"
            label={"Loan Grade"}
          />
          <Dropdown
            register={register}
            errors={errors}
            options={["Y", "N"]}
            id="cb_person_default_on_file"
            label={"Default on File"}
          />

          <div className="md:col-span-2 flex justify-center">
            <Button
              type="submit"
              loading={loading}
              loading_text={"Predicting..."}
              text={"Predict Loan Approval"}
              color={"#5757c2"}
            />
          </div>
          {/* <button type="submit">SUBMIT</button> */}
        </form>

        {/* Prediction Result Placeholder */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-2">Prediction Result:</h2>

          {prediction === 1 && (
            <div className="text-3xl flex flex-col font-bold text-red-600">
              <span className=" ">Risk Score: {riskScore} ⚠️</span>
              <span>Final verdict: Likely to Default</span>
            </div>
          )}
          {prediction === 0 && (
            <div className="text-3xl flex flex-col text-green-600">
              <span>Risk Score: {riskScore} ✅</span>
              <span>Final verdict: Likely to Pay Back</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
