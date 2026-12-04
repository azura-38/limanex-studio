import { useState } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Tab, TabList } from '@astryxdesign/core/TabList';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { Check, Clock, FileText, Lock, ShieldCheck, Stethoscope } from 'lucide-react';
import {
  VITACASE_DOCS,
  VITACASE_DOCTORS,
  VITACASE_REMINDERS,
  VITACASE_SECURITY,
} from '../data/studioData';

export type VitaCaseTab = 'vault' | 'reminders' | 'doctors' | 'security';

interface VitaCaseArtifactProps {
  activeTab?: VitaCaseTab;
  initialTab?: VitaCaseTab;
  onTabChange?: (tab: VitaCaseTab) => void;
  compact?: boolean;
}

export function VitaCaseArtifact({
  activeTab,
  initialTab = 'vault',
  onTabChange,
  compact = false,
}: VitaCaseArtifactProps) {
  const [internalTab, setInternalTab] = useState<VitaCaseTab>(initialTab);
  const [selectedDocId, setSelectedDocId] = useState<string>(VITACASE_DOCS[0].id);
  const [takenIds, setTakenIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const r of VITACASE_REMINDERS) {
      initial[r.id] = r.initialTaken;
    }
    return initial;
  });

  const currentTab = activeTab ?? internalTab;
  const handleTabChange = (val: string) => {
    const next = val as VitaCaseTab;
    if (onTabChange) {
      onTabChange(next);
    } else {
      setInternalTab(next);
    }
  };

  const docsToShow = compact ? VITACASE_DOCS.slice(0, 3) : VITACASE_DOCS;
  const activeDoc = VITACASE_DOCS.find((d) => d.id === selectedDocId) ?? VITACASE_DOCS[0];

  const toggleDose = (id: string) => {
    setTakenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="artifact-shell" aria-label="VitaCase interactive interface preview">
      <VStack gap={3}>
        <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
          <HStack gap={2} vAlign="center">
            <img
              src="/assets/vitacase-icon.webp"
              alt="VitaCase icon"
              width={28}
              height={28}
              style={{ borderRadius: 7, display: 'block' }}
            />
            <Text type="label" weight="semibold">
              VitaCase Vault
            </Text>
          </HStack>
          <Badge
            variant="success"
            label="AES-256-GCM"
            icon={<Lock size={12} strokeWidth={2} />}
          />
        </HStack>

        <TabList value={currentTab} onChange={handleTabChange} size="sm" hasDivider>
          <Tab value="vault" label="Vault" icon={<FileText size={14} />} />
          <Tab value="reminders" label="Reminders" icon={<Clock size={14} />} />
          <Tab value="doctors" label="Doctors" icon={<Stethoscope size={14} />} />
          {!compact && <Tab value="security" label="Security" icon={<ShieldCheck size={14} />} />}
        </TabList>

        {currentTab === 'vault' && (
          <VStack gap={2}>
            {docsToShow.map((doc) => {
              const isSelected = doc.id === activeDoc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  className="artifact-row"
                  data-selected={isSelected ? 'true' : 'false'}
                  onClick={() => setSelectedDocId(doc.id)}
                >
                  <HStack gap={3} vAlign="center" style={{ minWidth: 0 }}>
                    <FileText
                      size={16}
                      strokeWidth={1.75}
                      style={{ color: 'var(--color-text-accent)', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <VStack gap={0} style={{ minWidth: 0 }}>
                      <Text
                        type="code"
                        size="sm"
                        weight="medium"
                        maxLines={1}
                        hasTruncateTooltip={false}
                      >
                        {doc.filename}
                      </Text>
                      <Text type="supporting" color="secondary" size="sm">
                        {doc.category} · {doc.date}
                      </Text>
                    </VStack>
                  </HStack>
                  <Text type="code" size="sm" color="secondary" hasTabularNumbers>
                    {doc.size}
                  </Text>
                </button>
              );
            })}

            <Divider />
            <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
              {activeDoc.note}
            </Text>
          </VStack>
        )}

        {currentTab === 'reminders' && (
          <VStack gap={2}>
            {VITACASE_REMINDERS.map((med) => {
              const isTaken = Boolean(takenIds[med.id]);
              return (
                <button
                  key={med.id}
                  type="button"
                  className="artifact-row"
                  data-selected={isTaken ? 'true' : 'false'}
                  onClick={() => toggleDose(med.id)}
                  aria-pressed={isTaken}
                >
                  <VStack gap={0}>
                    <Text type="label" weight="medium">
                      {med.name}
                    </Text>
                    <Text type="supporting" color="secondary" size="sm" hasTabularNumbers>
                      {med.dose} · {med.stock}
                    </Text>
                  </VStack>
                  <Badge
                    variant={isTaken ? 'success' : 'neutral'}
                    label={isTaken ? `${med.time} Taken` : `${med.time} Due`}
                    icon={isTaken ? <Check size={12} /> : <Clock size={12} />}
                  />
                </button>
              );
            })}
            <Divider />
            <Text type="supporting" color="secondary" as="p" style={{ margin: 0 }}>
              Tap any dose row to preview local schedule logging — alerts fire offline.
            </Text>
          </VStack>
        )}

        {currentTab === 'doctors' && (
          <VStack gap={2}>
            {VITACASE_DOCTORS.map((doc) => (
              <div key={doc.id} className="artifact-row" style={{ cursor: 'default' }}>
                <VStack gap={0}>
                  <Text type="label" weight="medium">
                    {doc.name}
                  </Text>
                  <Text type="supporting" color="secondary" size="sm">
                    {doc.specialty} · {doc.clinic}
                  </Text>
                </VStack>
                <Text type="code" size="sm" color="secondary" hasTabularNumbers>
                  {doc.phone}
                </Text>
              </div>
            ))}
          </VStack>
        )}

        {currentTab === 'security' && (
          <VStack gap={2}>
            {VITACASE_SECURITY.map((row) => (
              <div key={row.label} className="artifact-row" style={{ cursor: 'default' }}>
                <VStack gap={0}>
                  <Text type="label" weight="medium">
                    {row.label}
                  </Text>
                  <Text type="supporting" color="secondary" size="sm">
                    {row.detail}
                  </Text>
                </VStack>
                <Badge variant="info" label={row.value} />
              </div>
            ))}
          </VStack>
        )}
      </VStack>
    </div>
  );
}
