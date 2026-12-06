import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EDImpliesPID() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Z}" /> のイデアルが単項であることは、イデアルの最小の正の元で割り算をすることで示しました（Proposition 2.1-3）。同じ議論は、ユークリッド関数が最小の元を使えば、任意のユークリッド整域で通用します。この節では ED が PID であることを証明し、イデアルの生成元を互除法で求める方法を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定理と証明</h2>

            <p className="leading-relaxed">
                イデアルの中でユークリッド関数の値が最小の元を選ぶと、その元で割った余りはイデアルに属しながらさらに小さくなろうとするので、<InlineMath math="0" /> でなければなりません。
            </p>

            <ContentBox type="theorem" title={<span>Theorem 6.2-1 (<InlineMath math="\mathrm{ED} \Rightarrow \mathrm{PID}" />)</span>}>
                <p>ユークリッド整域は単項イデアル整域である。より詳しく、ユークリッド関数 <InlineMath math="\delta" /> をもつ ED <InlineMath math="D" /> の <InlineMath math="(0)" /> でないイデアル <InlineMath math="I" /> は、<InlineMath math="I \setminus \{0\}" /> の中で <InlineMath math="\delta" /> が最小となる任意の元 <InlineMath math="b" /> によって <InlineMath math="I = (b)" /> と生成される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I = (0)" /> なら <InlineMath math="I = (0)" /> は主イデアルである。<InlineMath math="I \neq (0)" /> とする。<InlineMath math="\{\delta(c) \mid c \in I \setminus \{0\}\}" /> は非負整数の空でない集合なので最小値をもち、それを与える <InlineMath math="b" /> をとる。<InlineMath math="(b) \subset I" /> は明らかである。<InlineMath math="a \in I" /> を <InlineMath math="b" /> で割って <InlineMath math="a = qb + r" /> とすると、<InlineMath math="r = a - qb \in I" /> である。<InlineMath math="r \neq 0" /> なら <InlineMath math="\delta(r) < \delta(b)" /> となり、<InlineMath math="b" /> の選び方に反する。よって <InlineMath math="r = 0" />、<InlineMath math="a \in (b)" /> であり、<InlineMath math="I = (b)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有限生成のイデアル <InlineMath math="(a, b)" /> の生成元は、互除法で計算できます。互除法の最後の余り <InlineMath math="d" /> は <InlineMath math="d = ax + by \in (a, b)" /> で、<InlineMath math="a, b" /> を割り切るので <InlineMath math="(a, b) \subset (d)" /> となり、<InlineMath math="(a, b) = (d)" /> だからです（Theorem 5.3-1）。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-1 (<InlineMath math="\mathbb{Z}[i]" /> のイデアル <InlineMath math="(3 + i, 2)" />)</span>}>
                <p><InlineMath math="(3 + i)/2 = 1.5 + 0.5i" /> なので、商として <InlineMath math="1" /> をとると</p>
                <BlockMath math="3 + i = 1 \cdot 2 + (1 + i)" />
                <p>であり、<InlineMath math="N(1 + i) = 2 < 4 = N(2)" /> である。次に <InlineMath math="2 = (1 - i)(1 + i)" /> で割り切れる。よって</p>
                <BlockMath math="(3 + i, 2) = (1 + i)" />
                <p>である。実際 <InlineMath math="3 + i = (1 + i)(2 - i)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.2-2 (<InlineMath math="\mathbb{Q}[x]" /> のイデアル)</span>}>
                <p><InlineMath math="I = (x^2 - 1, x^2 + x - 2) \subset \mathbb{Q}[x]" /> とする。</p>
                <BlockMath math="x^2 + x - 2 = 1 \cdot (x^2 - 1) + (x - 1)" />
                <p>であり、<InlineMath math="x^2 - 1 = (x + 1)(x - 1)" /> で割り切れるので、<InlineMath math="I = (x - 1)" /> である。<InlineMath math="I" /> は <InlineMath math="1" /> を根にもつ 2 つの多項式が生成し、その共通根 <InlineMath math="1" /> に対応する生成元 <InlineMath math="x - 1" /> が得られた。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">系と逆が成り立たないこと</h2>

            <p className="leading-relaxed">
                第 5 章で ED であることを示した環は、すべて PID になります。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 6.2-1 (<InlineMath math="F[x]" /> と <InlineMath math="\mathbb{Z}[i]" /> は PID)</span>}>
                <p>体 <InlineMath math="F" /> 上の多項式環 <InlineMath math="F[x]" /> とガウス整数環 <InlineMath math="\mathbb{Z}[i]" /> は PID である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.1-1 と Theorem 5.2-1 より、どちらも ED である。Theorem 6.2-1 より PID である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                対偶をとると、PID でない整域は ED になりえないことが分かります。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-3 (<InlineMath math="\mathbb{Z}[x]" /> は ED でない)</span>}>
                <p>Proposition 6.1-1 より <InlineMath math="\mathbb{Z}[x]" /> は PID でないので、Theorem 6.2-1 の対偶より、どのような関数 <InlineMath math="\delta" /> をとっても <InlineMath math="\mathbb{Z}[x]" /> はユークリッド整域にならない。たとえば次数 <InlineMath math="\deg" /> は、<InlineMath math="x" /> を <InlineMath math="2" /> で割れない（<InlineMath math="x = 2q + r" /> で <InlineMath math="\deg r < 0" /> とはできない）ので、ユークリッド関数にならない。同様に <InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> も ED でない（Example 6.1-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 6.2-1 の逆、すなわち PID は ED かという問いの答えは否定的です。
            </p>

            <ContentBox type="remark" title="PID だが ED でない整域">
                <p><InlineMath math="\alpha = (1 + \sqrt{-19})/2" /> として <InlineMath math="\mathbb{Z}[\alpha] = \{a + b\alpha \mid a, b \in \mathbb{Z}\}" /> は PID ですが、どのようなユークリッド関数ももちません。ED でないことの証明にはモツキンの判定法が使われます：ED <InlineMath math="D" /> が体でなければ、<InlineMath math="\delta" /> が最小の非単元 <InlineMath math="u" /> について <InlineMath math="D/(u)" /> の元はすべて <InlineMath math="0" /> か単元の像になります（<InlineMath math="u" /> で割った余りは <InlineMath math="0" /> か単元）。<InlineMath math="\mathbb{Z}[\alpha]" /> はこの条件を満たす元をもちません。PID であることの証明には代数的整数論の道具が必要です（§7.5）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ED のイデアルは、ユークリッド関数が最小の元で生成される。よって ED は PID である。</li>
                    <li>イデアル <InlineMath math="(a, b)" /> の生成元は互除法で求められる最大公約数である。</li>
                    <li><InlineMath math="F[x]" />、<InlineMath math="\mathbb{Z}[i]" /> は PID であり、PID でない <InlineMath math="\mathbb{Z}[x]" /> は ED でない。</li>
                    <li>逆は成り立たず、<InlineMath math="\mathbb{Z}[(1 + \sqrt{-19})/2]" /> は PID だが ED でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
