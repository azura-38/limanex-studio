import type { ReactNode } from 'react';
import { useState } from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav';
import { Button } from '@astryxdesign/core/Button';
import { IconButton } from '@astryxdesign/core/IconButton';
import { Drawer } from '@astryxdesign/core/Drawer';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { Link } from '@astryxdesign/core/Link';
import { Divider } from '@astryxdesign/core/Divider';
import { ArrowRight, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { themes, defaultThemeSlug } from '../astryx-themes';
import { useThemeMode } from '../lib/themeMode';
import { LEGAL_LINKS, NAV_LINKS, PLAY_TRADEMARK_NOTICE, STUDIO_EMAIL } from '../data/studioData';

export type NavRouteKey = '/' | '/apps' | '/games' | '/ai' | '/privacy';

interface StudioShellProps {
  activeNav?: NavRouteKey;
  children: ReactNode;
}

function LimanexWordmark({ mode, height = 18 }: { mode: 'light' | 'dark'; height?: number }) {
  const src =
    mode === 'dark' ? '/assets/logo-wordmark-dark-nav.webp' : '/assets/logo-wordmark-light-nav.webp';
  const width = Math.round(height * (1200 / 209));
  return (
    <img
      src={src}
      alt="LIMANEX"
      width={width}
      height={height}
      style={{
        display: 'block',
        height,
        width: 'auto',
      }}
    />
  );
}

export function StudioShell({ activeNav, children }: StudioShellProps) {
  const { mode, toggleMode } = useThemeMode();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="studio-header">
        <div className="studio-header-inner">
          <TopNav
            label="Main navigation"
            heading={
              <TopNavHeading
                logo={<LimanexWordmark mode={mode} height={19} />}
                heading=""
                headingHref="/"
              />
            }
            centerContent={
              <div className="studio-nav-desktop">
                {NAV_LINKS.map((item) => (
                  <TopNavItem
                    key={item.href}
                    label={item.label}
                    href={item.href}
                    isSelected={activeNav === item.href}
                  />
                ))}
              </div>
            }
            endContent={
              <HStack gap={2} vAlign="center">
                <IconButton
                  label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                  tooltip={mode === 'light' ? 'Dark mode' : 'Light mode'}
                  variant="ghost"
                  size="sm"
                  icon={mode === 'light' ? <Moon size={16} strokeWidth={1.75} /> : <Sun size={16} strokeWidth={1.75} />}
                  onClick={toggleMode}
                />
                <span className="studio-header-cta">
                  <Button
                    label="Get in touch"
                    variant="primary"
                    size="sm"
                    href="/contact"
                    endContent={<ArrowRight size={15} strokeWidth={1.75} />}
                  />
                </span>
                <span className="studio-nav-mobile-trigger">
                  <IconButton
                    label="Open navigation menu"
                    variant="secondary"
                    size="sm"
                    icon={<Menu size={18} strokeWidth={1.75} />}
                    onClick={() => setMobileOpen(true)}
                  />
                </span>
              </HStack>
            }
          />
        </div>
      </header>

      <Drawer
        isOpen={mobileOpen}
        onOpenChange={setMobileOpen}
        label="Studio navigation"
        side="end"
        width={320}
      >
        <VStack gap={5} padding={4}>
          <HStack hAlign="between" vAlign="center">
            <HStack gap={2} vAlign="center">
              <LimanexWordmark mode={mode} height={17} />
            </HStack>
            <IconButton
              label="Close navigation menu"
              variant="ghost"
              size="sm"
              icon={<X size={18} strokeWidth={1.75} />}
              onClick={() => setMobileOpen(false)}
            />
          </HStack>

          <Divider />

          <VStack gap={1} as="nav" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Button
                key={item.href}
                label={item.label}
                href={item.href}
                variant={activeNav === item.href ? 'secondary' : 'ghost'}
                size="md"
                width="100%"
                onClick={() => setMobileOpen(false)}
              />
            ))}
          </VStack>

          <Divider />

          <VStack gap={3}>
            <Button
              label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              variant="secondary"
              size="md"
              width="100%"
              icon={mode === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              onClick={toggleMode}
            />
            <Button
              label="Get in touch"
              href="/contact"
              variant="primary"
              size="md"
              width="100%"
              endContent={<ArrowRight size={16} />}
              onClick={() => setMobileOpen(false)}
            />
          </VStack>
        </VStack>
      </Drawer>

      <main id="main-content">{children}</main>

      <footer className="studio-footer">
        <div className="studio-container">
          <VStack gap={6}>
            <div className="footer-cols">
              <VStack gap={3} hAlign="start">
                <HStack gap={2} vAlign="center">
                  <LimanexWordmark mode={mode} height={18} />
                </HStack>
                <Text type="supporting" color="secondary" as="p" style={{ maxWidth: '38ch' }}>
                  Independent software studio building offline-first mobile apps and tactile spatial games.
                </Text>
                <Link href={`mailto:${STUDIO_EMAIL}`} color="primary" type="label">
                  <HStack gap={1.5} vAlign="center" as="span">
                    <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{STUDIO_EMAIL}</span>
                  </HStack>
                </Link>
              </VStack>

              <VStack gap={3} hAlign="start">
                <Text type="label" weight="semibold" color="primary">
                  Navigation
                </Text>
                <ul className="footer-ul">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} color="secondary" type="supporting">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/about" color="secondary" type="supporting">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/press" color="secondary" type="supporting">
                      Press kit
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" color="secondary" type="supporting">
                      Contact us
                    </Link>
                  </li>
                </ul>
              </VStack>

              <VStack gap={3} hAlign="start">
                <Text type="label" weight="semibold" color="primary">
                  Legal and trust
                </Text>
                <ul className="footer-ul">
                  {LEGAL_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} color="secondary" type="supporting">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </VStack>
            </div>

            <Divider />

            <VStack gap={2}>
              <HStack hAlign="between" vAlign="center" wrap="wrap" gap={3}>
                <Text type="supporting" color="secondary">
                  © 2026 Limanex Studio
                </Text>
                <Text type="supporting" color="secondary">
                  Private, on-device software
                </Text>
              </HStack>
              <Text type="supporting" color="secondary" size="sm">
                {PLAY_TRADEMARK_NOTICE}
              </Text>
            </VStack>
          </VStack>
        </div>
      </footer>
    </Theme>
  );
}
