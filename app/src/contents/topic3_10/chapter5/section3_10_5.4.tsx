import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NormalSubgroupsAndNormalExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ガロア対応のもとで、中間体 <InlineMath math="E" /> が <InlineMath math="F" /> 上正規であることは、対応する部分群が正規部分群であることと同値になります。「正規」という言葉が体と群の両方で使われるのは偶然ではありません。この節ではこの対応を示し、さらに基礎体を広げたときにガロア群がどう変わるかを記述する推進定理を証明します。どちらも第 7 章の可解性の議論で中心的な役割を果たします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規性の対応</h2>

            <p className="leading-relaxed">
                中間体 <InlineMath math="E" /> が正規であるかどうかは、ガロア群の元で <InlineMath math="E" /> が動かされないかどうかで判定できます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (正規部分群と正規拡大)">
                <p><InlineMath math="K/F" /> をガロア拡大、<InlineMath math="G = \mathrm{Gal}(K/F)" /> とし、<InlineMath math="E" /> を中間体、<InlineMath math="H = \mathrm{Gal}(K/E)" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="E/F" /> が正規拡大であることと、<InlineMath math="H" /> が <InlineMath math="G" /> の正規部分群であることは同値である。</p>
                <p className="mt-2">(2) このとき <InlineMath math="E/F" /> はガロア拡大であり、制限写像 <InlineMath math="\sigma \mapsto \sigma|_E" /> は同型</p>
                <BlockMath math="G/H \cong \mathrm{Gal}(E/F)" />
                <p>を誘導する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) まず「<InlineMath math="E/F" /> が正規 <InlineMath math="\iff" /> すべての <InlineMath math="\sigma \in G" /> で <InlineMath math="\sigma(E) = E" />」を示す。</p>
                <p className="mt-2"><InlineMath math="E/F" /> が正規とし、<InlineMath math="\alpha \in E" /> とする。<InlineMath math="\sigma(\alpha)" /> は <InlineMath math="\mathrm{min}_F(\alpha)" /> の根であり（Proposition 5.1-1 (1)）、この多項式は <InlineMath math="E" /> で分解するので <InlineMath math="\sigma(\alpha) \in E" /> である。よって <InlineMath math="\sigma(E) \subset E" /> であり、<InlineMath math="\sigma" /> は <InlineMath math="F" />-線形な単射なので次元を比べて <InlineMath math="\sigma(E) = E" /> である。</p>
                <p className="mt-2">逆に、すべての <InlineMath math="\sigma" /> で <InlineMath math="\sigma(E) = E" /> とし、<InlineMath math="\alpha \in E" /> とする。Theorem 5.2-2 の証明 ((2) <InlineMath math="\Rightarrow" /> (3)) より <InlineMath math="\mathrm{min}_F(\alpha) = \prod (x - \alpha_i)" />（<InlineMath math="\alpha_i" /> は <InlineMath math="G" />-軌道の相異なる元）であり、各 <InlineMath math="\alpha_i = \sigma(\alpha)" /> は <InlineMath math="E" /> に属する。よって最小多項式は <InlineMath math="E" /> で分解し、<InlineMath math="E/F" /> は正規である。</p>
                <p className="mt-2">一方、Proposition 5.3-1 (3) より <InlineMath math="\sigma(E) = K^{\sigma H \sigma^{-1}}" /> であり、ガロア対応は全単射なので、<InlineMath math="\sigma(E) = E \iff \sigma H \sigma^{-1} = H" /> である。以上より (1) が従う。</p>
                <p className="mt-2">(2) 正規なら <InlineMath math="\sigma(E) = E" /> なので、制限 <InlineMath math="r(\sigma) = \sigma|_E" /> は <InlineMath math="\mathrm{Aut}(E/F)" /> の元であり、<InlineMath math="r : G \to \mathrm{Aut}(E/F)" /> は群準同型である。その核は <InlineMath math="E" /> を固定する元の全体 <InlineMath math="H" /> である。第一同型定理より <InlineMath math="r(G) \cong G/H" /> で、Theorem 5.3-1 (3) と Proposition 5.1-1 (3) より</p>
                <BlockMath math="[E : F] = [G : H] = |r(G)| \leq |\mathrm{Aut}(E/F)| \leq [E : F]" />
                <p>である。よって <InlineMath math="|\mathrm{Aut}(E/F)| = [E : F]" />、すなわち <InlineMath math="E/F" /> はガロア拡大で、<InlineMath math="r" /> は全射であり、<InlineMath math="G/H \cong \mathrm{Gal}(E/F)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="S_3" /> の場合で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 5.4-1 (<InlineMath math="x^3 - 2" /> の分解体の正規な中間体)</span>}>
                <p>Example 5.3-2 の記号で、<InlineMath math="\langle\sigma\rangle = A_3" /> は <InlineMath math="S_3" /> の正規部分群（指数 2）なので、対応する <InlineMath math="\mathbb{Q}(\omega)/\mathbb{Q}" /> は正規でガロア拡大であり、</p>
                <BlockMath math="\mathrm{Gal}(\mathbb{Q}(\omega)/\mathbb{Q}) \cong S_3/A_3 \cong \mathbb{Z}/2\mathbb{Z}" />
                <p>である。実際、<InlineMath math="\mathbb{Q}(\omega)" /> は <InlineMath math="x^2 + x + 1" /> の分解体である。一方 <InlineMath math="\langle\tau\rangle" /> は正規部分群でない（<InlineMath math="\sigma\tau\sigma^{-1} = \sigma^2\tau \notin \langle\tau\rangle" />）ので、<InlineMath math="\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}" /> は正規でない。これは Example 3.2-1 と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">推進定理</h2>

            <p className="leading-relaxed">
                ガロア拡大 <InlineMath math="K/F" /> の基礎体を、別の拡大 <InlineMath math="L" /> に取り替えたら、ガロア群はどう変わるでしょうか。答えは「元のガロア群の部分群になる」です。以下、<InlineMath math="K" /> と <InlineMath math="L" /> はある共通の体 <InlineMath math="M" />（たとえば <InlineMath math="\mathbb{C}" />）の部分体とし、<InlineMath math="KL" /> は <InlineMath math="M" /> の中での合成体とします。
            </p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (推進定理)">
                <p><InlineMath math="K/F" /> をガロア拡大、<InlineMath math="L/F" /> を拡大とし、<InlineMath math="K, L" /> は共通の体 <InlineMath math="M" /> に含まれるとする。このとき <InlineMath math="KL/L" /> はガロア拡大であり、制限写像 <InlineMath math="\tau \mapsto \tau|_K" /> は同型</p>
                <BlockMath math="\mathrm{Gal}(KL/L) \cong \mathrm{Gal}(K/K \cap L)" />
                <p>を与える。特に <InlineMath math="\mathrm{Gal}(KL/L)" /> は <InlineMath math="\mathrm{Gal}(K/F)" /> の部分群と同型であり、<InlineMath math="[KL : L] = [K : K \cap L]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-2 より、<InlineMath math="K" /> はある分離多項式 <InlineMath math="f \in F[x]" /> の分解体で、<InlineMath math="K = F(\alpha_1, \ldots, \alpha_n)" />（<InlineMath math="\alpha_i" /> は <InlineMath math="f" /> の根）と書ける。すると <InlineMath math="KL = L(\alpha_1, \ldots, \alpha_n)" /> は <InlineMath math="f" /> の <InlineMath math="L" /> 上の分解体であり、<InlineMath math="f" /> は分離的なので <InlineMath math="KL/L" /> はガロア拡大である。</p>
                <p className="mt-2"><InlineMath math="\tau \in \mathrm{Gal}(KL/L)" /> は <InlineMath math="F \subset L" /> を固定し、<InlineMath math="f" /> の根を根に移すので、<InlineMath math="\tau(K) = K" /> である。よって制限 <InlineMath math="r(\tau) = \tau|_K \in \mathrm{Gal}(K/F)" /> が定まり、<InlineMath math="r" /> は群準同型である。<InlineMath math="r(\tau) = \mathrm{id}" /> なら <InlineMath math="\tau" /> は <InlineMath math="\alpha_i" /> と <InlineMath math="L" /> を固定するので <InlineMath math="\tau = \mathrm{id}" /> であり、<InlineMath math="r" /> は単射である。</p>
                <p className="mt-2">像を <InlineMath math="H = r(\mathrm{Gal}(KL/L))" /> とする。<InlineMath math="a \in K" /> について、<InlineMath math="a \in K^H" /> はすべての <InlineMath math="\tau \in \mathrm{Gal}(KL/L)" /> で <InlineMath math="\tau(a) = a" /> となることと同値であり、Theorem 5.2-2 (2) より <InlineMath math="(KL)^{\mathrm{Gal}(KL/L)} = L" /> なので、これは <InlineMath math="a \in L" /> と同値である。よって <InlineMath math="K^H = K \cap L" /> であり、ガロアの基本定理より <InlineMath math="H = \mathrm{Gal}(K/K^H) = \mathrm{Gal}(K/K \cap L)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                共通部分 <InlineMath math="K \cap L" /> が小さいほど、ガロア群はあまり縮みません。具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.4-2 (推進定理の例)">
                <p><InlineMath math="K = \mathbb{Q}(\omega)" />、<InlineMath math="L = \mathbb{Q}(\sqrt[3]{2})" />（<InlineMath math="M = \mathbb{C}" />）とする。<InlineMath math="KL = \mathbb{Q}(\sqrt[3]{2}, \omega)" /> である。<InlineMath math="K \cap L" /> は <InlineMath math="K" /> の部分体なので次数は <InlineMath math="[K : \mathbb{Q}] = 2" /> の約数であり、<InlineMath math="K \cap L \subset L \subset \mathbb{R}" /> は <InlineMath math="\omega" /> を含まないので <InlineMath math="K \cap L = \mathbb{Q}" /> である。推進定理より</p>
                <BlockMath math="\mathrm{Gal}(KL/L) \cong \mathrm{Gal}(\mathbb{Q}(\omega)/\mathbb{Q}) \cong \mathbb{Z}/2\mathbb{Z}" />
                <p>であり、<InlineMath math="[KL : L] = 2" /> となる。これは Example 5.2-5 で求めた <InlineMath math="\mathrm{Gal}(K L/\mathbb{Q}(\sqrt[3]{2})) = \langle\tau\rangle" /> と一致する。一方、<InlineMath math="L = \mathbb{Q}(\sqrt{-3})" /> とすると <InlineMath math="K \cap L = K" /> なので <InlineMath math="\mathrm{Gal}(KL/L)" /> は自明である（<InlineMath math="\omega = (-1 + \sqrt{-3})/2" />）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                推進定理が第 7 章でどのように使われるかを述べておきます。
            </p>

            <ContentBox type="remark" title="推進定理の使い道">
                <p>推進定理によれば、基礎体を広げると、ガロア群は元のガロア群の部分群に縮みます。広げても新しい対称性は生まれません。第 7 章では、多項式を冪根で解くための準備として、基礎体にあらかじめ 1 の冪根を添加します。そのとき多項式のガロア群は元のガロア群の部分群に変わるだけなので、「ガロア群が可解群である」という性質は保たれます（可解群の部分群は可解）。歴史的には、この定理はラグランジュやガロアの「自然な無理数（natural irrationality）」の議論にさかのぼります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガロア拡大 <InlineMath math="K/F" /> の中間体 <InlineMath math="E" /> について、<InlineMath math="E/F" /> が正規 <InlineMath math="\iff" /> <InlineMath math="\mathrm{Gal}(K/E)" /> が正規部分群 <InlineMath math="\iff" /> すべての <InlineMath math="\sigma" /> で <InlineMath math="\sigma(E) = E" /> である。</li>
                    <li>このとき <InlineMath math="E/F" /> はガロア拡大で、<InlineMath math="\mathrm{Gal}(E/F) \cong G/\mathrm{Gal}(K/E)" /> である。</li>
                    <li>推進定理：<InlineMath math="\mathrm{Gal}(KL/L) \cong \mathrm{Gal}(K/K \cap L)" /> であり、基礎体を広げるとガロア群は部分群になる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
