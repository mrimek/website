'use client';

import { Check, Code, Copy, Rocket, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';

type LaunchTab = 'development' | 'quickstart' | 'production';
type ShellType = 'bash' | 'powershell';

const linkClass = 'text-gray-500 hover:text-gray-300 underline underline-offset-2';

export default function QuickStartBlock() {
  const [copied, setCopied] = useState(false);
  const [launchTab, setLaunchTab] = useState<LaunchTab>('quickstart');
  const [shell, setShell] = useState<ShellType>('bash');

  useEffect(() => {
    if (navigator.platform?.startsWith('Win') || navigator.userAgent?.includes('Windows')) {
      setShell('powershell');
    }
  }, []);

  // Reset copied state when tab changes
  useEffect(() => {
    setCopied(false);
  }, [launchTab]);

  const lc = shell === 'bash' ? '\\' : '`';

  const getQuickstartCommand = () =>
    `docker pull archestra/platform:latest;\ndocker run -p 9000:9000 -p 3000:3000 ${lc}\n  -e ARCHESTRA_QUICKSTART=true ${lc}\n  -e ARCHESTRA_BETA=true ${lc}\n  -v /var/run/docker.sock:/var/run/docker.sock ${lc}\n  -v archestra-postgres-data:/var/lib/postgresql/data ${lc}\n  -v archestra-app-data:/app/data ${lc}\n  archestra/platform;`;

  const commands: Record<LaunchTab, string> = {
    development: 'git clone https://github.com/archestra-ai/archestra.git\ncd archestra/platform\ntilt up',
    quickstart: getQuickstartCommand(),
    production: `helm upgrade archestra-platform ${lc}\n  oci://europe-west1-docker.pkg.dev/friendly-path-465518-r6/archestra-public/helm-charts/archestra-platform ${lc}\n  --install ${lc}\n  --namespace archestra ${lc}\n  --set archestra.env.HOSTNAME="0.0.0.0" ${lc}\n  --create-namespace ${lc}\n  --wait`,
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(commands[launchTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTabChange = (tab: LaunchTab) => {
    setLaunchTab(tab);
    setCopied(false);
  };

  const renderLineContinuation = () => <span className="text-gray-600">{lc}</span>;

  const renderQuickstartCommand = () => (
    <div>
      <div className="flex text-gray-600 mb-3">
        <span className="select-none mr-4">#</span>
        <span>
          Requires:{' '}
          <a href="https://docs.docker.com/get-docker/" target="_blank" rel="noopener noreferrer" className={linkClass}>
            Docker
          </a>
        </span>
      </div>
      <div className="flex">
        <span className="text-gray-600 select-none mr-4">$</span>
        <span>
          <span className="text-cyan-400">docker pull</span>{' '}
          <span className="text-gray-300">archestra/platform:latest</span>
        </span>
      </div>
      <div className="flex mt-2">
        <span className="text-gray-600 select-none mr-4">$</span>
        <div>
          <span className="text-cyan-400">docker run</span>{' '}
          <span className="text-yellow-300">-p 9000:9000 -p 3000:3000</span> {renderLineContinuation()}
          {'\n'}
          <span className="text-gray-300">
            {'  '}-e <span className="text-purple-400">ARCHESTRA_QUICKSTART</span>=true
          </span>{' '}
          {renderLineContinuation()}
          {'\n'}
          <span className="text-gray-300">
            {'  '}-e <span className="text-purple-400">ARCHESTRA_BETA</span>=true
          </span>{' '}
          {renderLineContinuation()}
          {'\n'}
          <span className="text-gray-300">{'  '}-v /var/run/docker.sock:/var/run/docker.sock</span>{' '}
          {renderLineContinuation()}
          {'\n'}
          <span className="text-gray-300">{'  '}-v archestra-postgres-data:/var/lib/postgresql/data</span>{' '}
          {renderLineContinuation()}
          {'\n'}
          <span className="text-gray-300">{'  '}-v archestra-app-data:/app/data</span> {renderLineContinuation()}
          {'\n'}
          <span className="text-gray-300">{'  '}archestra/platform</span>
        </div>
      </div>
      <div className="flex text-gray-600 mt-3">
        <span className="select-none mr-4">#</span>
        <span>
          Then open{' '}
          <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer" className={linkClass}>
            http://localhost:3000
          </a>
        </span>
      </div>
      <div className="flex text-gray-600">
        <span className="select-none mr-4">#</span>
        <span>
          Full guide:{' '}
          <a href="/docs/platform-deployment#docker-deployment" className={linkClass}>
            Deployment Guide
          </a>
        </span>
      </div>
    </div>
  );

  return (
    <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-800">
      {/* Tabs */}
      <div className="bg-gray-900 px-4 flex gap-0 border-b border-gray-700/50">
        <div className="flex gap-0 flex-1">
          {[
            { key: 'quickstart' as const, label: 'Local Quickstart', icon: Terminal },
            { key: 'development' as const, label: 'Development', icon: Code },
            { key: 'production' as const, label: 'Production', icon: Rocket },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = launchTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => handleTabChange(tab.key)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all relative ${
                  isActive ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
                {isActive && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" />}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          {launchTab !== 'development' && (
            <div className="flex items-center gap-1 text-xs">
              <button
                onClick={() => setShell('bash')}
                className={`px-2 py-1 rounded transition-colors ${
                  shell === 'bash' ? 'text-gray-200 bg-gray-700' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                Linux / macOS
              </button>
              <button
                onClick={() => setShell('powershell')}
                className={`px-2 py-1 rounded transition-colors ${
                  shell === 'powershell' ? 'text-gray-200 bg-gray-700' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                Windows
              </button>
            </div>
          )}
        </div>
      </div>
      {/* Code content */}
      <div className="bg-[#0d1117] p-6 font-mono text-sm md:text-base leading-relaxed overflow-x-auto relative whitespace-pre-wrap">
        <button
          onClick={handleCopy}
          className={`absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md transition-all z-20 ${
            copied ? 'bg-green-500/20 text-green-400' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-700/50'
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
        {launchTab === 'development' && (
          <div>
            <div className="flex text-gray-600 mb-3">
              <span className="select-none mr-4">#</span>
              <span>
                Requires:{' '}
                <a
                  href="https://docs.tilt.dev/install.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Tilt
                </a>{' '}
                and{' '}
                <a
                  href="https://docs.docker.com/get-docker/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Docker
                </a>
              </span>
            </div>
            <div className="flex">
              <span className="text-gray-600 select-none mr-4">$</span>
              <span>
                <span className="text-cyan-400">git clone</span>{' '}
                <span className="text-gray-300">https://github.com/archestra-ai/archestra.git</span>
              </span>
            </div>
            <div className="flex">
              <span className="text-gray-600 select-none mr-4">$</span>
              <span>
                <span className="text-cyan-400">cd</span> <span className="text-gray-300">archestra/platform</span>
              </span>
            </div>
            <div className="flex">
              <span className="text-gray-600 select-none mr-4">$</span>
              <span className="text-green-400">tilt up</span>
            </div>
            <div className="flex text-gray-600 mt-3">
              <span className="select-none mr-4">#</span>
              <span>
                Then open{' '}
                <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  http://localhost:3000
                </a>
              </span>
            </div>
            <div className="flex text-gray-600">
              <span className="select-none mr-4">#</span>
              <span>
                Full guide:{' '}
                <a href="/docs/platform-developer-quickstart" className={linkClass}>
                  Developer Quickstart
                </a>
              </span>
            </div>
          </div>
        )}
        {launchTab === 'quickstart' && renderQuickstartCommand()}
        {launchTab === 'production' && (
          <div>
            <div className="flex text-gray-600 mb-3">
              <span className="select-none mr-4">#</span>
              <span>
                Requires:{' '}
                <a
                  href="https://helm.sh/docs/intro/install/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Helm
                </a>
                ,{' '}
                <a
                  href="https://kubernetes.io/docs/tasks/tools/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  kubectl
                </a>
                , a Kubernetes cluster
              </span>
            </div>
            <div className="flex">
              <span className="text-gray-600 select-none mr-4">$</span>
              <div>
                <span className="text-cyan-400">helm upgrade</span>{' '}
                <span className="text-gray-300">archestra-platform</span> {renderLineContinuation()}
                {'\n'}
                <span className="text-gray-300">{'  '}oci://europe-west1-docker.pkg.dev/friendly-path-465518-r6/</span>
                {'\n'}
                <span className="text-gray-300">{'    '}archestra-public/helm-charts/archestra-platform</span>{' '}
                {renderLineContinuation()}
                {'\n'}
                <span className="text-yellow-300">{'  '}--install</span> {renderLineContinuation()}
                {'\n'}
                <span className="text-yellow-300">{'  '}--namespace</span>{' '}
                <span className="text-gray-300">archestra</span> {renderLineContinuation()}
                {'\n'}
                <span className="text-yellow-300">{'  '}--set</span>{' '}
                <span className="text-purple-400">archestra.env.HOSTNAME</span>
                <span className="text-gray-300">=&quot;0.0.0.0&quot;</span> {renderLineContinuation()}
                {'\n'}
                <span className="text-yellow-300">{'  '}--create-namespace</span> {renderLineContinuation()}
                {'\n'}
                <span className="text-yellow-300">{'  '}--wait</span>
              </div>
            </div>
            <div className="flex text-gray-600 mt-3">
              <span className="select-none mr-4">#</span>
              <span>
                Full guide:{' '}
                <a href="/docs/platform-deployment#helm-deployment" className={linkClass}>
                  Deployment Guide
                </a>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
