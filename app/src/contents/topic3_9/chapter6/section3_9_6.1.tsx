import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PIDDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}" /> のイデアルはすべて 1 つの整数で生成されました（Proposition 2.1-3）。この性質をもつ整域を単項イデアル整域（PID）といいます。PID は、ユークリッド整域より広く、なお整数とよく似た算術が成り立つクラスです。この節では PID を定義し、PID でない例と、PID における最大公約数の存在を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単項イデアル整域</h2>

            <p className="leading-relaxed">
                すべてのイデアルが主イデアル（単項イデアル）である整域を考えます。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (単項イデアル整域)">
                <p>整域 <InlineMath math="D" /> のすべてのイデアルが主イデアル <InlineMath math="(a) = aD" /> であるとき、<InlineMath math="D" /> を<b>単項イデアル整域</b>（principal ideal domain、PID）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (PID の例)">
                <p><InlineMath math="\mathbb{Z}" /> は Proposition 2.1-3 より PID である。体 <InlineMath math="F" /> のイデアルは <InlineMath math="(0)" /> と <InlineMath math="F = (1)" /> だけなので（Example 2.1-3）、体は PID である。§6.2 で、ユークリッド整域はすべて PID であることを示す。</p>
            </ContentBox>

            <p className="leading-relaxed">
                一方、整数係数の多項式環は PID ではありません。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 6.1-1 (<InlineMath math="\mathbb{Z}[x]" /> は PID でない)</span>}>
                <p><InlineMath math="\mathbb{Z}[x]" /> は整域であるが、PID ではない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{Z}" /> は整域なので、Theorem 4.1-1 より <InlineMath math="\mathbb{Z}[x]" /> は整域である。Example 2.2-2 で示したように、イデアル <InlineMath math="(2, x)" /> は主イデアルでない。よって PID ではない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                二次整数環にも PID でないものがあります。ノルムを使って示します。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-2 (<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> は PID でない)</span>}>
                <p><InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> のノルムを <InlineMath math="N(a + b\sqrt{-5}) = a^2 + 5b^2" /> とすると、<InlineMath math="N" /> は乗法的である。イデアル <InlineMath math="I = (2, 1 + \sqrt{-5})" /> が <InlineMath math="I = (\gamma)" /> と書けたとする。<InlineMath math="\gamma \mid 2" /> より <InlineMath math="N(\gamma) \mid N(2) = 4" />、<InlineMath math="\gamma \mid 1 + \sqrt{-5}" /> より <InlineMath math="N(\gamma) \mid 6" /> なので、<InlineMath math="N(\gamma) \in \{1, 2\}" /> である。<InlineMath math="a^2 + 5b^2 = 2" /> は整数解をもたないので <InlineMath math="N(\gamma) = 1" />、すなわち <InlineMath math="\gamma = \pm 1" /> で <InlineMath math="I = \mathbb{Z}[\sqrt{-5}]" /> となる。</p>
                <p className="mt-2">一方、<InlineMath math="I" /> の元 <InlineMath math="2\alpha + (1 + \sqrt{-5})\beta" /> を <InlineMath math="\alpha = a + b\sqrt{-5}" />、<InlineMath math="\beta = c + d\sqrt{-5}" /> で展開すると</p>
                <BlockMath math="(2a + c - 5d) + (2b + c + d)\sqrt{-5}" />
                <p>であり、2 つの係数の差 <InlineMath math="2a - 2b - 6d" /> は偶数である。<InlineMath math="1 = 1 + 0\sqrt{-5}" /> では係数の差が奇数なので <InlineMath math="1 \notin I" /> となり、矛盾する。よって <InlineMath math="I" /> は主イデアルでなく、<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> は PID でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">PID の基本性質</h2>

            <p className="leading-relaxed">
                整除関係はイデアルの包含関係に言い換えられます：<InlineMath math="a \mid b \iff (b) \subset (a)" />。PID ではこの言い換えにより、最大公約数がイデアルの和として得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (PID の最大公約数)">
                <p><InlineMath math="D" /> を PID とし、<InlineMath math="a, b \in D" /> とする。<InlineMath math="(a) + (b) = (d)" /> となる <InlineMath math="d" /> は <InlineMath math="a, b" /> の最大公約数である。特に PID では任意の 2 元の最大公約数が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(a) + (b)" /> はイデアルなので、PID の定義より <InlineMath math="(d)" /> と書ける。<InlineMath math="(a) \subset (d)" />、<InlineMath math="(b) \subset (d)" /> より <InlineMath math="d \mid a" />、<InlineMath math="d \mid b" /> である。<InlineMath math="c" /> を公約数とすると <InlineMath math="(a), (b) \subset (c)" /> なので、<InlineMath math="(a) + (b) \subset (c)" />（Proposition 2.2-2 の最小性）、すなわち <InlineMath math="(d) \subset (c)" /> であり、<InlineMath math="c \mid d" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                整数で確かめてみます。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-3 (<InlineMath math="(12) + (18) = (6)" />)</span>}>
                <p><InlineMath math="\mathbb{Z}" /> で <InlineMath math="(12) + (18) = \{12x + 18y\}" /> は <InlineMath math="6" /> の倍数からなり、<InlineMath math="6 = 18 - 12" /> を含むので <InlineMath math="(6)" /> に等しい。Proposition 6.1-2 より <InlineMath math="\gcd(12, 18) = 6" /> である（Example 5.3-1 と一致する）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                PID の剰余環は一般に整域ではありませんが、イデアルが単項であるという性質は引き継がれます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.1-3 (PID の剰余環のイデアル)">
                <p>PID <InlineMath math="D" /> のイデアル <InlineMath math="I" /> について、剰余環 <InlineMath math="D/I" /> のイデアルはすべて主イデアルである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対応定理（Theorem 2.6-1）より、<InlineMath math="D/I" /> のイデアルは <InlineMath math="J/I" />（<InlineMath math="J \supset I" /> は <InlineMath math="D" /> のイデアル）の形である。<InlineMath math="J = (a)" /> と書けるので、<InlineMath math="J/I = \{ra + I\} = (\bar{a})" /> は主イデアルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                剰余類環のイデアルで確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 6.1-4 (<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> のイデアル)</span>}>
                <p>Example 2.6-1 で求めた <InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> の 6 個のイデアルは、いずれも <InlineMath math="(\bar{d})" />（<InlineMath math="d = 1, 2, 3, 4, 6, 12" />）と主イデアルの形をしている。たとえばイデアル <InlineMath math="(\bar{8}, \overline{10})" /> は <InlineMath math="\bar{2} = \overline{10} - \bar{8}" /> を含み、<InlineMath math="(\bar{2})" /> に等しい。<InlineMath math="\mathbb{Z}/12\mathbb{Z}" /> は整域でないので PID ではないが、イデアルはすべて単項である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                PID でない整域を扱うための理論について触れておきます。
            </p>

            <ContentBox type="remark" title="PID でない整域とイデアル類群">
                <p><InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> は PID ではありませんが、0 でないイデアルが素イデアルの積に一意に分解するという、PID より弱い良い性質をもちます。このような整域をデデキント整域といいます。デデキント整域が PID からどれだけ離れているかは、イデアル類群という有限アーベル群で測られ、<InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> のイデアル類群は位数 2 です。これらは 5-18 代数数論で学びます。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべてのイデアルが主イデアルである整域を PID という。<InlineMath math="\mathbb{Z}" /> と体は PID である。</li>
                    <li><InlineMath math="\mathbb{Z}[x]" />（<InlineMath math="(2, x)" />）と <InlineMath math="\mathbb{Z}[\sqrt{-5}]" />（<InlineMath math="(2, 1 + \sqrt{-5})" />）は PID でない。</li>
                    <li>PID では <InlineMath math="(a) + (b) = (d)" /> の生成元 <InlineMath math="d" /> が最大公約数であり、最大公約数は常に存在する。</li>
                    <li>PID の剰余環のイデアルはすべて主イデアルである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
