import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export interface ResponseDisplayProps {
  response: string;
  isError?: boolean;
}

function parseMarkdown(text: string) {
  let html = text;
  
  // Заголовки (синие)
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mt-4 mb-2 text-blue-600 dark:text-blue-400">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3 text-blue-600 dark:text-blue-400">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-6 mb-4 text-blue-600 dark:text-blue-400">$1</h1>');
  
  // Жирный текст (индиго - сине-фиолетовый)
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-indigo-700 dark:text-indigo-400">$1</strong>');
  
  // Курсив
  html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
  
  // Списки (упрощенная версия)
  html = html.replace(/^- (.*$)/gim, '<li class="ml-4">• $1</li>');
  
  return html;
}

export default function ResponseDisplay({ response, isError }: ResponseDisplayProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(response);
    toast({
      title: "Скопировано",
      description: "Ответ скопирован в буфер обмена",
    });
  };

  if (!response) return null;

  return (
    <Card className="animate-in fade-in slide-in-from-top-4 duration-300 bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-700/50">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <div className="flex items-center gap-2">
          {isError ? (
            <AlertCircle className="h-5 w-5 text-destructive" />
          ) : (
            <CheckCircle2 className="h-5 w-5 text-chart-2" />
          )}
          <h3 className="font-semibold">
            {isError ? "Ошибка" : "Ответ"}
          </h3>
        </div>
        
        {!isError && (
          <Button
            size="icon"
            variant="ghost"
            onClick={handleCopy}
            data-testid="button-copy"
          >
            <Copy className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      
      <CardContent>
        <div 
          className={`prose prose-sm max-w-none leading-relaxed ${
            isError ? "text-destructive" : ""
          }`}
          data-testid="text-response"
          dangerouslySetInnerHTML={{ 
            __html: parseMarkdown(response).split('\n').map(line => 
              line.trim() ? line : '<br/>'
            ).join('\n')
          }}
        />
      </CardContent>
    </Card>
  );
}
