'use client';

import { useState, useRef, type ChangeEvent } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Loader2, Upload, AlertCircle } from 'lucide-react';
import { diagnoseCropDisease, type DiagnoseCropDiseaseOutput } from '@/ai/flows/crop-disease-diagnosis';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/LanguageContext';

const translations = {
  en: {
    title: 'AI Crop Doctor',
    description: 'Upload a photo of your crop to identify diseases and pests.',
    imagePreview: 'Image preview will appear here',
    uploadButton: 'Upload Image',
    diagnoseButton: 'Diagnose Plant',
    diagnosingButton: 'Diagnosing...',
    noImageTitle: 'No image selected',
    noImageDescription: 'Please upload an image of a plant to diagnose.',
    diagnosisFailedTitle: 'Diagnosis Failed',
    diagnosisFailedDescription: 'Something went wrong. Please try again.',
    diagnosisResultTitle: 'Diagnosis Result',
    identifiedIssue: 'Identified Issue:',
    confidence: 'Confidence:',
    treatmentSuggestions: 'Treatment Suggestions:',
  },
  kn: {
    title: 'AI ಬೆಳೆ ವೈದ್ಯ',
    description: 'ರೋಗಗಳು ಮತ್ತು ಕೀಟಗಳನ್ನು ಗುರುತಿಸಲು ನಿಮ್ಮ ಬೆಳೆಯ ಫೋಟೋವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    imagePreview: 'ಚಿತ್ರದ ಪೂರ್ವವೀಕ್ಷಣೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ',
    uploadButton: 'ಚಿತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ',
    diagnoseButton: 'ಸಸ್ಯವನ್ನು ಪತ್ತೆ ಮಾಡಿ',
    diagnosingButton: 'ಪತ್ತೆ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    noImageTitle: 'ಯಾವುದೇ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಲಾಗಿಲ್ಲ',
    noImageDescription: 'ದಯವಿಟ್ಟು ಪತ್ತೆಹಚ್ಚಲು ಸಸ್ಯದ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    diagnosisFailedTitle: 'ರೋಗನಿರ್ಣಯ ವಿಫಲವಾಗಿದೆ',
    diagnosisFailedDescription: 'ಕೆಲವು ದೋಷ ಕಂಡುಬಂದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    diagnosisResultTitle: 'ರೋಗನಿರ್ಣಯದ ಫಲಿತಾಂಶ',
    identifiedIssue: 'ಗುರುತಿಸಲಾದ ಸಮಸ್ಯೆ:',
    confidence: 'ವಿಶ್ವಾಸ:',
    treatmentSuggestions: 'ಚಿಕಿತ್ಸೆಯ ಸಲಹೆಗಳು:',
  },
  hi: {
    title: 'एआई फसल डॉक्टर',
    description: 'रोगों और कीटों की पहचान के लिए अपनी फसल की एक तस्वीर अपलोड करें।',
    imagePreview: 'छवि पूर्वावलोकन यहां दिखाई देगा',
    uploadButton: 'छवि अपलोड करें',
    diagnoseButton: 'पौधे का निदान करें',
    diagnosingButton: 'निदान हो रहा है...',
    noImageTitle: 'कोई छवि नहीं चुनी गई',
    noImageDescription: 'कृपया निदान के लिए पौधे की एक छवि अपलोड करें।',
    diagnosisFailedTitle: 'निदान विफल',
    diagnosisFailedDescription: 'कुछ गलत हो गया। कृपया पुन: प्रयास करें।',
    diagnosisResultTitle: 'निदान परिणाम',
    identifiedIssue: 'पहचानी गई समस्या:',
    confidence: 'आत्मविश्वास:',
    treatmentSuggestions: 'उपचार के सुझाव:',
  },
};

export default function CropDoctorPage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DiagnoseCropDiseaseOutput | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { language } = useLanguage();
  const t = translations[language];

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
        title: t.noImageTitle,
        description: t.noImageDescription,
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
        const diagnosisResult = await diagnoseCropDisease({ photoDataUri, language });
        setResult(diagnosisResult);
      };
      reader.onerror = (error) => {
        throw new Error('Failed to read file');
      };
    } catch (error) {
      console.error('Diagnosis failed:', error);
      toast({
        variant: 'destructive',
        title: t.diagnosisFailedTitle,
        description: t.diagnosisFailedDescription,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl py-8 px-4">
      <div className="text-center mb-8">
        <h1 className="font-headline text-3xl font-bold text-primary">{t.title}</h1>
        <p className="mt-2 text-muted-foreground">{t.description}</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-full h-64 border-2 border-dashed rounded-lg flex items-center justify-center bg-muted/50">
              {imagePreview ? (
                <Image src={imagePreview} alt="Crop preview" width={256} height={256} className="object-contain max-h-full max-w-full rounded-md" />
              ) : (
                <p className="text-muted-foreground">{t.imagePreview}</p>
              )}
            </div>
            <Input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            <Button onClick={() => fileInputRef.current?.click()} size="lg">
              <Upload className="mr-2 h-5 w-5" />
              {t.uploadButton}
            </Button>
            {imagePreview && (
              <Button onClick={handleDiagnose} disabled={isLoading} size="lg" className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    {t.diagnosingButton}
                  </>
                ) : (
                  t.diagnoseButton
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
              <AlertCircle className="mr-2 h-6 w-6 text-primary" /> {t.diagnosisResultTitle}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">{t.identifiedIssue}</h3>
              <p className="text-muted-foreground">{result.diseaseIdentification.diseaseName}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">{t.confidence}</h3>
              <p className="text-muted-foreground">{(result.diseaseIdentification.confidence * 100).toFixed(2)}%</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">{t.treatmentSuggestions}</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.treatmentSuggestions}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
