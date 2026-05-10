import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useUploadPrescription } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { FileText, UploadCloud, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const uploadSchema = z.object({
  file: z.any()
    .refine((files) => files?.length === 1, "File is required.")
    .refine((files) => files?.[0]?.size <= 10000000, `Max file size is 10MB.`)
    .refine(
      (files) => ["application/pdf", "image/jpeg", "image/png"].includes(files?.[0]?.type),
      "Only .pdf, .jpg and .png formats are supported."
    ),
});

export function Upload() {
  const { toast } = useToast();
  const uploadPrescription = useUploadPrescription();
  const [uploadedResult, setUploadedResult] = useState<any>(null);

  const form = useForm<z.infer<typeof uploadSchema>>({
    resolver: zodResolver(uploadSchema),
  });

  const onSubmit = (data: z.infer<typeof uploadSchema>) => {
    const file = data.file[0];
    // In a real app, we'd upload the file to cloud storage here and get a URL.
    // For this mock, we just submit the metadata.
    uploadPrescription.mutate({
      data: {
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size
      }
    }, {
      onSuccess: (res) => {
        setUploadedResult(res);
        toast({
          title: "Upload Successful",
          description: "Your prescription has been securely uploaded.",
        });
      },
      onError: (error) => {
        toast({
          title: "Upload Failed",
          description: error.message || "An error occurred.",
          variant: "destructive"
        });
      }
    });
  };

  if (uploadedResult) {
    return (
      <div className="max-w-md mx-auto mt-12 animate-in zoom-in duration-300">
        <Card className="border-green-200 bg-green-50/50 shadow-sm text-center">
          <CardContent className="pt-10 pb-10 flex flex-col items-center gap-4">
            <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Complete</h2>
              <p className="text-muted-foreground mb-4">Your document has been securely stored.</p>
              <div className="flex items-center justify-center gap-2 text-sm font-medium bg-white px-4 py-2 rounded-md border inline-flex">
                <FileText className="h-4 w-4 text-primary" />
                {uploadedResult.fileName}
              </div>
            </div>
            <Button variant="outline" className="mt-4" onClick={() => {
              setUploadedResult(null);
              form.reset();
            }}>
              Upload Another Document
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto animate-in fade-in duration-500">
      <div className="mb-8 text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4">
          <UploadCloud className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Upload Prescription</h1>
        <p className="text-muted-foreground mt-2">
          Securely upload your past prescriptions or lab reports for the doctor to review during your consultation.
        </p>
      </div>

      <Card className="border-muted/60 shadow-md">
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              <FormField
                control={form.control}
                name="file"
                render={({ field: { onChange, value, ...rest } }) => (
                  <FormItem>
                    <FormLabel>Select Document</FormLabel>
                    <FormControl>
                      <div className="border-2 border-dashed rounded-xl p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer relative">
                        <Input 
                          type="file" 
                          accept=".pdf,.png,.jpg,.jpeg"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          onChange={(e) => onChange(e.target.files)}
                          {...rest} 
                        />
                        <UploadCloud className="mx-auto h-10 w-10 text-muted-foreground mb-4" />
                        {value && value.length > 0 ? (
                          <div className="text-primary font-medium flex flex-col items-center gap-2">
                            <FileText className="h-5 w-5" />
                            {value[0].name}
                          </div>
                        ) : (
                          <>
                            <p className="font-medium text-gray-900">Click to upload or drag and drop</p>
                            <p className="text-sm text-muted-foreground mt-1">PDF, PNG, JPG up to 10MB</p>
                          </>
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                disabled={uploadPrescription.isPending}
              >
                {uploadPrescription.isPending ? "Uploading..." : "Securely Upload Document"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
