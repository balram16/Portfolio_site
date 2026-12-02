'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ThemeMode } from '../data/portfolioData';

interface ContactProps {
  theme: ThemeMode;
}

const ContactSection = styled.section`
  min-height: 92vh;
  padding: 110px 50px 60px;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    padding: 90px 20px 44px;
  }
`;

const Container = styled.div`
  max-width: 1180px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 42px;
`;

const HeaderBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Eyebrow = styled.span<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: ${props => (props.$mode === 'dark' ? '#38bdf8' : '#2563eb')};
`;

const SectionTitle = styled.h2<{ $mode: ThemeMode }>`
  font-size: clamp(2rem, 3.8vw, 2.9rem);
  font-weight: 700;
  color: ${props => (props.$mode === 'dark' ? '#f8fafc' : '#0f172a')};
`;

const SectionSub = styled.p<{ $mode: ThemeMode }>`
  max-width: 680px;
  font-size: 1.02rem;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#475569')};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 32px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const InfoColumn = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const ChannelCard = styled(motion.div)<{ $mode: ThemeMode }>`
  padding: 18px 20px;
  border-radius: 16px;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(11, 17, 29, 0.78)' : 'rgba(255, 255, 255, 0.9)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.16)' : 'rgba(37, 99, 235, 0.14)')};
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
`;

const ChannelMeta = styled.div<{ $mode: ThemeMode }>`
  display: flex;
  flex-direction: column;
  gap: 3px;

  span.k {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    letter-spacing: 0.08em;
    color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
  }
  span.v {
    font-size: 0.98rem;
    font-weight: 600;
    color: ${props => (props.$mode === 'dark' ? '#f1f5f9' : '#0f172a')};
    word-break: break-word;
  }
`;

const CopyBtn = styled.button<{ $copied: boolean; $mode: ThemeMode }>`
  padding: 7px 12px;
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid
    ${props =>
      props.$copied
        ? '#00f5a0'
        : props.$mode === 'dark'
        ? 'rgba(56, 189, 248, 0.3)'
        : 'rgba(37, 99, 235, 0.3)'};
  background: ${props =>
    props.$copied
      ? 'rgba(0, 245, 160, 0.16)'
      : props.$mode === 'dark'
      ? 'rgba(15, 23, 42, 0.9)'
      : 'rgba(241, 245, 249, 0.95)'};
  color: ${props =>
    props.$copied ? '#00f5a0' : props.$mode === 'dark' ? '#38bdf8' : '#2563eb'};
`;

const SocialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 6px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const SocialCard = styled(motion.a)<{ $mode: ThemeMode }>`
  padding: 14px;
  border-radius: 14px;
  text-decoration: none;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(11, 17, 29, 0.78)' : 'rgba(255, 255, 255, 0.9)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(56, 189, 248, 0.16)' : 'rgba(37, 99, 235, 0.14)')};
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 600;
  color: ${props => (props.$mode === 'dark' ? '#e2e8f0' : '#0f172a')};

  &:hover {
    border-color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
    color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
  }
`;

const TerminalForm = styled(motion.form)<{ $mode: ThemeMode }>`
  border-radius: 20px;
  overflow: hidden;
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(8, 13, 24, 0.88)' : 'rgba(255, 255, 255, 0.94)'};
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(0, 245, 160, 0.24)' : 'rgba(5, 150, 105, 0.24)')};
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
`;

const FormBar = styled.div<{ $mode: ThemeMode }>`
  padding: 12px 18px;
  border-bottom: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)')};
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: ${props => (props.$mode === 'dark' ? '#94a3b8' : '#64748b')};
`;

const FormBody = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const RowTwo = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label<{ $mode: ThemeMode }>`
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: ${props => (props.$mode === 'dark' ? '#38bdf8' : '#2563eb')};
`;

const Input = styled.input<{ $mode: ThemeMode }>`
  padding: 12px 14px;
  border-radius: 10px;
  font-family: var(--font-sans);
  font-size: 0.95rem;
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(148, 163, 184, 0.22)' : 'rgba(15, 23, 42, 0.16)')};
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(3, 5, 8, 0.65)' : 'rgba(248, 250, 252, 0.9)'};
  color: ${props => (props.$mode === 'dark' ? '#f1f5f9' : '#0f172a')};

  &:focus {
    outline: none;
    border-color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
  }
`;

const Textarea = styled.textarea<{ $mode: ThemeMode }>`
  padding: 12px 14px;
  border-radius: 10px;
  font-family: var(--font-sans);
  font-size: 0.95rem;
  min-height: 130px;
  resize: vertical;
  border: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(148, 163, 184, 0.22)' : 'rgba(15, 23, 42, 0.16)')};
  background: ${props =>
    props.$mode === 'dark' ? 'rgba(3, 5, 8, 0.65)' : 'rgba(248, 250, 252, 0.9)'};
  color: ${props => (props.$mode === 'dark' ? '#f1f5f9' : '#0f172a')};

  &:focus {
    outline: none;
    border-color: ${props => (props.$mode === 'dark' ? '#00f5a0' : '#059669')};
  }
`;

const DispatchBtn = styled(motion.button)<{ $mode: ThemeMode }>`
  align-self: flex-start;
  padding: 13px 26px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 700;
  background: ${props =>
    props.$mode === 'dark'
      ? 'linear-gradient(135deg, #00f5a0, #06b6d4)'
      : 'linear-gradient(135deg, #059669, #2563eb)'};
  color: ${props => (props.$mode === 'dark' ? '#030508' : '#ffffff')};
`;

const StatusNotice = styled(motion.div)`
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(0, 245, 160, 0.12);
  border: 1px solid rgba(0, 245, 160, 0.35);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: #00f5a0;
`;

const Footer = styled.footer<{ $mode: ThemeMode }>`
  width: 100%;
  max-width: 1180px;
  margin-top: 64px;
  padding-top: 24px;
  border-top: 1px solid
    ${props => (props.$mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.1)')};
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: ${props => (props.$mode === 'dark' ? '#64748b' : '#64748b')};
`;

const Contact: React.FC<ContactProps> = ({ theme }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('panigrahibalram16@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:panigrahibalram16@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <ContactSection id="contact">
      <Container>
        <HeaderBlock>
          <Eyebrow $mode={theme}>06 // GET IN TOUCH</Eyebrow>
          <SectionTitle $mode={theme}>Let&apos;s Build Something Great</SectionTitle>
          <SectionSub $mode={theme}>
            Open to full-stack &amp; backend software engineering roles, cloud projects, and
            meaningful collaborations.
          </SectionSub>
        </HeaderBlock>

        <Grid>
          <InfoColumn
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <ChannelCard $mode={theme}>
              <ChannelMeta $mode={theme}>
                <span className="k">DIRECT EMAIL</span>
                <span className="v">panigrahibalram16@gmail.com</span>
              </ChannelMeta>
              <CopyBtn type="button" $copied={copied} $mode={theme} onClick={handleCopyEmail}>
                {copied ? 'COPIED ✓' : 'COPY'}
              </CopyBtn>
            </ChannelCard>

            <ChannelCard $mode={theme}>
              <ChannelMeta $mode={theme}>
                <span className="k">PHONE</span>
                <span className="v">+91 8484965844</span>
              </ChannelMeta>
              <CopyBtn
                as="a"
                href="tel:+918484965844"
                $copied={false}
                $mode={theme}
                style={{ textDecoration: 'none' }}
              >
                CALL
              </CopyBtn>
            </ChannelCard>

            <ChannelCard $mode={theme}>
              <ChannelMeta $mode={theme}>
                <span className="k">LOCATION</span>
                <span className="v">Mumbai, India</span>
              </ChannelMeta>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#00f5a0' }}>
                IST (UTC+5:30)
              </span>
            </ChannelCard>

            <SocialGrid>
              <SocialCard
                $mode={theme}
                href="https://github.com/balram16"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
              >
                <span>GitHub</span>
                <span>↗</span>
              </SocialCard>
              <SocialCard
                $mode={theme}
                href="https://linkedin.com/in/balramp16"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
              >
                <span>LinkedIn</span>
                <span>↗</span>
              </SocialCard>
              <SocialCard
                $mode={theme}
                href="https://instagram.com/balram.panigrahi"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
              >
                <span>Instagram</span>
                <span>↗</span>
              </SocialCard>
            </SocialGrid>
          </InfoColumn>

          <TerminalForm
            $mode={theme}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <FormBar $mode={theme}>
              <span>POST /api/uplink/message</span>
              <span style={{ color: '#00f5a0' }}>TLS · MAILTO DISPATCH</span>
            </FormBar>

            <FormBody>
              <RowTwo>
                <Field>
                  <Label $mode={theme}>name:</Label>
                  <Input
                    $mode={theme}
                    type="text"
                    name="name"
                    required
                    placeholder="Ada Lovelace"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </Field>
                <Field>
                  <Label $mode={theme}>email:</Label>
                  <Input
                    $mode={theme}
                    type="email"
                    name="email"
                    required
                    placeholder="ada@compute.dev"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </Field>
              </RowTwo>

              <Field>
                <Label $mode={theme}>subject:</Label>
                <Input
                  $mode={theme}
                  type="text"
                  name="subject"
                  required
                  placeholder="Distributed Systems / Full Stack Opportunity"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </Field>

              <Field>
                <Label $mode={theme}>payload:</Label>
                <Textarea
                  $mode={theme}
                  name="message"
                  required
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </Field>

              <DispatchBtn
                $mode={theme}
                type="submit"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                &gt;_ Dispatch Message
              </DispatchBtn>

              {isSubmitted && (
                <StatusNotice initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  ✓ Mail client triggered — or reach directly at panigrahibalram16@gmail.com
                </StatusNotice>
              )}
            </FormBody>
          </TerminalForm>
        </Grid>
      </Container>

      <Footer $mode={theme}>
        <span>&lt;BP /&gt; Balram Panigrahi — Software Engineer</span>
        <span>Press ⌘K / Ctrl+K anywhere to launch Command Palette</span>
      </Footer>
    </ContactSection>
  );
};

export default Contact;
