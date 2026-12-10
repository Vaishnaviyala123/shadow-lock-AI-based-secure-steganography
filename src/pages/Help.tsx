import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, Lock, Unlock, Shield, Eye, Sparkles } from "lucide-react";

const Help = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Help & Support</h1>
        <p className="text-muted-foreground">Learn how to use ShadowLock effectively</p>
      </div>

      <div className="grid gap-6 max-w-4xl">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5" />
              Frequently Asked Questions
            </CardTitle>
            <CardDescription>Everything you need to know about ShadowLock</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>How does steganography work?</AccordionTrigger>
                <AccordionContent>
                  ShadowLock uses LSB (Least Significant Bit) steganography to hide your message in the pixels of an image. The changes are invisible to the human eye, making your secret completely undetectable.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>Is my message secure?</AccordionTrigger>
                <AccordionContent>
                  Yes! Your messages are encrypted with bcrypt password hashing before being embedded. Even if someone extracts the hidden data, they cannot read it without the correct password.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>Can I use voice messages?</AccordionTrigger>
                <AccordionContent>
                  Absolutely! ShadowLock supports both text and voice messages. Record your voice, and it will be converted to encrypted data and hidden in your chosen image.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>What image formats are supported?</AccordionTrigger>
                <AccordionContent>
                  You can upload any common image format (PNG, JPEG, WebP). The encoded output is always PNG to preserve the hidden data quality.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger>How do I share encoded images?</AccordionTrigger>
                <AccordionContent>
                  Simply download your encoded image and share it anywhere - social media, email, messaging apps. The image looks completely normal to everyone else.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Key Features</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex gap-3">
              <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold">Encode Secrets</h3>
                <p className="text-sm text-muted-foreground">Hide text or voice messages inside any image</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Unlock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold">Decode Messages</h3>
                <p className="text-sm text-muted-foreground">Extract hidden messages with the correct password</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Shield className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold">Military-Grade Security</h3>
                <p className="text-sm text-muted-foreground">Bcrypt encryption and LSB steganography</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Eye className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold">Invisible to Detection</h3>
                <p className="text-sm text-muted-foreground">Images look identical to the original</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold">AI-Generated Cover Images</h3>
                <p className="text-sm text-muted-foreground">Generate unique images for maximum security</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Help;
