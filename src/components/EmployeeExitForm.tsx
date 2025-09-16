import React from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

type FormValues = {
  employeeName: string;
  employeeId: string;
  designation: string;
  entityName: string;
  func: string;
  doj: string;
  dor: string;
  lastWorkingDate: string;
  reportingManager: string;
  location: string;
  address?: string;
  personalEmail: string;
  mobile: string;
  altContact?: string;
  hrbpName: string;
  attachment?: FileList;
};

const schema = yup
  .object({
    employeeName: yup.string().required('Employee Name is required'),
    employeeId: yup.string().required('Employee ID is required'),
    designation: yup.string().required('Designation is required'),
    entityName: yup.string().required('Entity Name is required'),
    func: yup.string().required('Function is required'),
    doj: yup.string().required('DOJ is required'),
    dor: yup.string().required('Date Of Resignation is required'),
    lastWorkingDate: yup.string().required('Last Working Date is required'),
    reportingManager: yup.string().required('Reporting Manager is required'),
    location: yup.string().required('Location is required'),
    address: yup.string().optional(),
    personalEmail: yup
      .string()
      .email('Enter a valid email')
      .required('Personal Email ID is required'),
    mobile: yup
      .string()
      .matches(/^\d{10}$/g, 'Mobile must be 10 digits numeric')
      .required('Mobile No is required'),
    altContact: yup.string().optional(),
    hrbpName: yup.string().required('HRBP Name is required'),
    attachment: yup.mixed<FileList>().optional(),
  })
  .required() as yup.ObjectSchema<any>;

const inputBase =
  'w-full px-3 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition';
const labelBase = 'block text-sm font-medium text-gray-700 mb-1';
const errorBase = 'mt-1 text-xs text-red-600';

const EmployeeExitForm: React.FC<{ onSubmitSuccess?: (values: FormValues) => void }> = ({
  onSubmitSuccess,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: yupResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    // In real app, upload attachment and post to API here
    await new Promise((r) => setTimeout(r, 500));
    onSubmitSuccess?.(values);
    reset();
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
      <h3 className="text-xl font-bold text-gray-900 mb-2">Employee Exit Request</h3>
      <p className="text-sm text-gray-500 mb-6">
        Fields marked with <span className="text-red-500">*</span> are required.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Grid fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelBase}>
              Employee Name <span className="text-red-500">*</span>
            </label>
            <input className={inputBase} {...register('employeeName')} placeholder="John Doe" />
            {errors.employeeName && <p className={errorBase}>{errors.employeeName.message}</p>}
          </div>
          <div>
            <label className={labelBase}>
              Employee ID <span className="text-red-500">*</span>
            </label>
            <input className={inputBase} {...register('employeeId')} placeholder="E-1001" />
            {errors.employeeId && <p className={errorBase}>{errors.employeeId.message}</p>}
          </div>

          <div>
            <label className={labelBase}>
              Designation / Local Title <span className="text-red-500">*</span>
            </label>
            <input className={inputBase} {...register('designation')} placeholder="Software Engineer" />
            {errors.designation && <p className={errorBase}>{errors.designation.message}</p>}
          </div>
          <div>
            <label className={labelBase}>
              Entity Name <span className="text-red-500">*</span>
            </label>
            <select className={inputBase} {...register('entityName')}>
              <option value="">Select entity</option>
              <option>ABC Pvt Ltd</option>
              <option>XYZ Global</option>
              <option>Acme India</option>
            </select>
            {errors.entityName && <p className={errorBase}>{errors.entityName.message}</p>}
          </div>

          <div>
            <label className={labelBase}>
              Function <span className="text-red-500">*</span>
            </label>
            <select className={inputBase} {...register('func')}>
              <option value="">Select function</option>
              <option>Engineering</option>
              <option>Sales</option>
              <option>HR</option>
              <option>Finance</option>
              <option>Operations</option>
            </select>
            {errors.func && <p className={errorBase}>{errors.func.message}</p>}
          </div>

          <div>
            <label className={labelBase}>
              DOJ (Date of Joining) <span className="text-red-500">*</span>
            </label>
            <input type="date" className={inputBase} {...register('doj')} />
            {errors.doj && <p className={errorBase}>{errors.doj.message}</p>}
          </div>
          <div>
            <label className={labelBase}>
              Date Of Resignation <span className="text-red-500">*</span>
            </label>
            <input type="date" className={inputBase} {...register('dor')} />
            {errors.dor && <p className={errorBase}>{errors.dor.message}</p>}
          </div>

          <div>
            <label className={labelBase}>
              Last Working Date <span className="text-red-500">*</span>
            </label>
            <input type="date" className={inputBase} {...register('lastWorkingDate')} />
            {errors.lastWorkingDate && <p className={errorBase}>{errors.lastWorkingDate.message}</p>}
          </div>

          <div>
            <label className={labelBase}>
              Reporting Manager <span className="text-red-500">*</span>
            </label>
            <input className={inputBase} {...register('reportingManager')} placeholder="Manager Name" />
            {errors.reportingManager && <p className={errorBase}>{errors.reportingManager.message}</p>}
          </div>

          <div>
            <label className={labelBase}>
              Location <span className="text-red-500">*</span>
            </label>
            <input className={inputBase} {...register('location')} placeholder="City, Country" />
            {errors.location && <p className={errorBase}>{errors.location.message}</p>}
          </div>

          <div className="md:col-span-2">
            <label className={labelBase}>Address for any future communication</label>
            <textarea rows={3} className={inputBase} {...register('address')} placeholder="Address" />
            {errors.address && <p className={errorBase}>{errors.address.message}</p>}
          </div>

          <div>
            <label className={labelBase}>
              Personal Email ID <span className="text-red-500">*</span>
            </label>
            <input type="email" className={inputBase} {...register('personalEmail')} placeholder="name@example.com" />
            {errors.personalEmail && <p className={errorBase}>{errors.personalEmail.message}</p>}
          </div>
          <div>
            <label className={labelBase}>
              Mobile No for any future communication <span className="text-red-500">*</span>
            </label>
            <input className={inputBase} {...register('mobile')} placeholder="10 digit mobile number" />
            {errors.mobile && <p className={errorBase}>{errors.mobile.message}</p>}
          </div>

          <div>
            <label className={labelBase}>Alternate Contact No</label>
            <input className={inputBase} {...register('altContact')} placeholder="Optional" />
            {errors.altContact && <p className={errorBase}>{errors.altContact.message}</p>}
          </div>
          <div>
            <label className={labelBase}>
              HRBP Name <span className="text-red-500">*</span>
            </label>
            <select className={inputBase} {...register('hrbpName')}>
              <option value="">Select HRBP</option>
              <option>Ajay Kumar</option>
              <option>Nithya R</option>
              <option>Priya S</option>
            </select>
            {errors.hrbpName && <p className={errorBase}>{errors.hrbpName.message}</p>}
          </div>

          <div className="md:col-span-2">
            <label className={labelBase}>Attachment</label>
            <input type="file" className={inputBase} {...register('attachment')} />
          </div>
        </div>

        {/* Notes */}
        <div className="rounded-xl bg-purple-50 border border-purple-100 p-4 text-sm text-purple-800">
          <p className="mb-1">Note 1: Clearance mails will be triggered to other stakeholders post clearance from Manager / HOD.</p>
          <p>Note 2: This is employee’s responsibility to get clearance from all the Stakeholders.</p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="px-4 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow hover:from-purple-700 hover:to-pink-700 transition disabled:opacity-60"
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeExitForm;


