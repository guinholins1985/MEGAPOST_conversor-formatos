import React from 'react';
import { ConversionResultData } from '../types';

interface ConversionResultProps {
  result: ConversionResultData;
  originalFile: File;
}

const DownloadIcon: React.FC = () => (
    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
);


export const ConversionResult: React.FC<ConversionResultProps> = ({ result, originalFile }) => {
  const handleDownload = () => {
    const url = URL.createObjectURL(originalFile);
    const a = document.createElement('a');
    a.href = url;
    a.download = result.newFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-700/50 p-6 rounded-lg animate-fade-in space-y-4">
      <h3 className="text-lg font-semibold text-cyan-300">Informações da Conversão</h3>
      <p className="text-sm text-slate-300">
        {result.formatDescription}
      </p>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900/50 p-4 rounded-md">
        <div className="text-sm font-mono break-all mb-3 sm:mb-0">
          <span className="text-slate-400">Novo nome do arquivo: </span>
          <span className="text-green-400">{result.newFileName}</span>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center justify-center w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-green-500 transition-colors duration-200"
        >
            <DownloadIcon />
          Baixar
        </button>
      </div>
    </div>
  );
};