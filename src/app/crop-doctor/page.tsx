'use client';

import { useState, useRef, type ChangeEvent } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Loader2, Upload, AlertCircle } from 'lucide-react';
import { diagnoseCropDisease, type DiagnoseCropDiseaseOutput } from '@/ai/flows/crop-disease-diagnosis';
import { useToast } from '@/hooks/use-toast';

export default function CropDoctorPage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DiagnoseCropDiseaseOutput | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleDiagnose = async () => {
    if (!imageFile) {
      toast({
        variant: 'destructive',
        title: 'No image selected',
        description: 'Please upload an image of a plant to diagnose.',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(imageFile);
      reader.onload = async () => {
        const photoDataUri = reader.result as string;
        const diagnosisResult = await diagnoseCropDisease({ photoDataUri });
        setResult(diagnosisResult);
      };
      reader.onerror = (error) => {
        throw new Error('Failed to read file');
      };
    } catch (error) {
      console.error('Diagnosis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Diagnosis Failed',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="font-headline text-3xl font-bold text-primary">AI Crop Doctor</h1>
        <p className="mt-2 text-muted-foreground">Upload a photo of your crop to identify diseases and pests.</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-full h-64 border-2 border-dashed rounded-lg flex items-center justify-center bg-muted/50">
              {imagePreview ? (
                <Image src={imagePreview} alt="Crop preview" width={256} height={256} className="object-contain max-h-full max-w-full rounded-md" />
              ) : (
                <p className="text-muted-foreground">Image preview will appear here</p>
              )}
            </div>
            <Input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            <Button onClick={() => fileInputRef.current?.click()} size="lg">
              <Upload className="mr-2 h-5 w-5" />
              Upload Image
            </Button>
            {imagePreview && (
              <Button onClick={handleDiagnose} disabled={isLoading} size="lg" className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Diagnosing...
                  </>
                ) : (
                  'Diagnose Plant'
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      
      {result && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center">
              <AlertCircle className="mr-2 h-6 w-6 text-primary" /> Diagnosis Result
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Identified Issue:</h3>
              <p className="text-muted-foreground">{result.diseaseIdentification.diseaseName}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Confidence:</h3>
              <p className="text-muted-foreground">{(result.diseaseIdentification.confidence * 100).toFixed(2)}%</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Treatment Suggestions (in Kannada):</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.treatmentSuggestions}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
