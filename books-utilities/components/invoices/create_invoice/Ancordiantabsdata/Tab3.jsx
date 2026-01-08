"use client"
import Global_textarea_input from '@/components/global/Global_textarea_input'
import React from 'react'
import { useForm } from 'react-hook-form';
export default function Tab3() {
  const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm();


  return (
    <div>
                  
                      <div className="flex flex-wrap">
                        <div className="my-7 mx-4  w-[90%]   ">
                          <Global_textarea_input
                            errors={errors}
                            label={"Notes"}
                            rows={"4"}
                            cols={"30"}
                            label_style={"text-black text-[14px] font-[400]"}
                            name={"notes"}
                            placeholder={"This will show up on the invoice."}
                            register={register}
                            validation={false}
                          />
                        </div>
                        <div className="my-7 mx-4 w-[90%]">
                          <Global_textarea_input
                            errors={errors}
                            label={"Statement Description"}
                            label_style={"text-black text-[14px] font-[400]"}
                            name={"description"}
                            rows={"4"}
                            cols={"30"}
                            placeholder={
                              "If you send statements to customers, this will show up as description for the invoice."
                            }
                            register={register}
                            validation={false}
                          />
                        </div>
                      </div>
               
                 
    </div>
  )
}
