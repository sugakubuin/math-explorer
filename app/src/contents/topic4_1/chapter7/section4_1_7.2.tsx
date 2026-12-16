import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_2_1, Fig7_2_4 } from '../figures/Figures';

export default function OrthogonalDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">射影定理を閉部分空間に適用すると、残差が部分空間に直交することがわかります。その結果、ヒルベルト空間はどの閉部分空間とその直交補空間の直和にも分解できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直交分解定理</h2>
            <p className="leading-relaxed">部分空間は凸なので、前節の定理が使えます。</p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (直交分解定理)">
                <p><InlineMath math="M" /> をヒルベルト空間 <InlineMath math="H" /> の閉部分空間とする。任意の <InlineMath math="x \in H" /> は</p>
                <BlockMath math="x = m + n \quad (m \in M,\ n \in M^\perp)" />
                <p>の形にただ1通りに表される。ここで</p>
                <BlockMath math="m = P_M x" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="m = P_M x" />、<InlineMath math="n = x - m" /> とする。任意の <InlineMath math="y \in M" /> とスカラー <InlineMath math="\alpha" /> に対し <InlineMath math="m + \alpha y \in M" /> なので、Theorem 7.1-2 より <InlineMath math="\mathrm{Re}\,\langle n, \alpha y\rangle \le 0" /> である。<InlineMath math="\alpha = \langle n, y\rangle" /> とすると <InlineMath math="\mathrm{Re}\,\langle n, \alpha y\rangle = |\langle n,y\rangle|^2" /> となるので、<InlineMath math="\langle n, y\rangle = 0" /> である。一意性は、<InlineMath math="m + n = m' + n'" /> ならば <InlineMath math="m - m' = n' - n \in M \cap M^\perp = \{0\}" /> であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<>直交分解。一般の場合を示した。</>}>
                <Fig7_2_1 />
            </Figure>
            <p className="leading-relaxed">このとき <InlineMath math="H" /> は <InlineMath math="M" /> と <InlineMath math="M^\perp" /> の<b>直交直和（orthogonal direct sum）</b>であるといい、<InlineMath math="H = M \oplus M^\perp" /> と書きます。</p>

            <ContentBox type="example" title="Example 7.2-1 (定数と平均0の分解)">
                <p><InlineMath math="H = L^2(0,1)" />、<InlineMath math="M" /> を定数関数の空間とする。<InlineMath math="\displaystyle M^\perp = \{g \mid \int_0^1 g = 0\}" /> であり、分解は</p>
                <BlockMath math="f = \int_0^1 f\,dt + \Bigl(f - \int_0^1 f\,dt\Bigr)" />
                <p>である。<InlineMath math="f(t) = t" /> では <InlineMath math="t = \tfrac12 + (t - \tfrac12)" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">分解定理から、直交補空間を2回とる操作の結果がわかります。</p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (二重直交補空間)">
                <p>部分集合 <InlineMath math="S \subset H" /> に対し、<InlineMath math="(S^\perp)^\perp" /> は <InlineMath math="S" /> の張る部分空間の閉包 <InlineMath math="E" /> に一致する。とくに <InlineMath math="S" /> の張る部分空間が稠密であることは <InlineMath math="S^\perp = \{0\}" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 6.4-2 より <InlineMath math="S^\perp = E^\perp" /> であり、<InlineMath math="E \subset (E^\perp)^\perp" /> である。<InlineMath math="x \in (E^\perp)^\perp" /> を <InlineMath math="x = m + n" />（<InlineMath math="m \in E" />、<InlineMath math="n \in E^\perp" />）と分解すると、<InlineMath math="n = x - m \in (E^\perp)^\perp" /> である。よって <InlineMath math="n" /> は自分自身と直交し、<InlineMath math="n = 0" />、<InlineMath math="x = m \in E" /> となる。後半は、<InlineMath math="E = H" /> と <InlineMath math="E^\perp = \{0\}" /> の同値性による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この稠密性の判定法は、次節以降でくり返し使います。</p>

            <ContentBox type="example" title="Example 7.2-2 (稠密性の判定)">
                <p><InlineMath math="\ell^2" /> で <InlineMath math="v_n = e_n - e_{n+1}" /> の張る空間は稠密である。<InlineMath math="y \perp v_n" /> ならば <InlineMath math="y_n = y_{n+1}" /> となり、<InlineMath math="y" /> は定数列になる。<InlineMath math="\ell^2" /> の定数列は <InlineMath math="0" /> だけである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直交射影の性質</h2>
            <p className="leading-relaxed">分解の <InlineMath math="M" /> 成分をとる写像は線形になります。一般の凸集合への射影は線形ではないので、これは部分空間に特有の性質です。</p>

            <ContentBox type="theorem" title="Theorem 7.2-2 (直交射影の基本性質)">
                <p><InlineMath math="M \ne \{0\}" /> を閉部分空間とし、<InlineMath math="P = P_M" /> とする。<InlineMath math="P" /> は有界線形作用素で、次が成り立つ。</p>
                <p>(1)</p>
                <BlockMath math="\begin{aligned} &P^2 = P, \\ &\|P\| = 1 \end{aligned}" />
                <p>である。</p>
                <p>(2)</p>
                <BlockMath math="\begin{aligned} &\mathrm{Ran}\,P = M, \\ &\mathrm{Ker}\,P = M^\perp \end{aligned}" />
                <p>であり、</p>
                <BlockMath math="I - P = P_{M^\perp}" />
                <p>である。</p>
                <p>(3) すべての <InlineMath math="x, y" /> で次が成り立つ。</p>
                <BlockMath math="\langle Px, y\rangle = \langle x, Py\rangle" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分解の一意性より <InlineMath math="P" /> は線形である。ピタゴラスの定理より <InlineMath math="\|x\|^2 = \|Px\|^2 + \|x - Px\|^2" /> なので <InlineMath math="\|P\| \le 1" /> で、<InlineMath math="x \in M" /> では <InlineMath math="Px = x" /> だから <InlineMath math="\|P\| = 1" />、<InlineMath math="P^2 = P" /> である。(2) は分解の形から直ちに従う。(3) <InlineMath math="x - Px" /> と <InlineMath math="y - Py" /> は <InlineMath math="M^\perp" /> に属するので、<InlineMath math="\langle Px, y\rangle = \langle Px, Py\rangle = \langle x, Py\rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">部分空間が有限次元の場合、射影は具体的な和で書けます。</p>

            <ContentBox type="example" title="Example 7.2-3 (有限次元部分空間への射影)">
                <p><InlineMath math="e_1, \ldots, e_n" /> が <InlineMath math="M" /> の正規直交基底ならば</p>
                <BlockMath math="P_M x = \sum_{k=1}^n \langle x, e_k\rangle e_k" />
                <p>である。右辺は <InlineMath math="M" /> に属し、<InlineMath math="x" /> から引くと各 <InlineMath math="e_j" /> に直交するからである。</p>
            </ContentBox>
            <p className="leading-relaxed">射影は、最良近似を求める問題そのものです。</p>

            <ContentBox type="example" title="Example 7.2-4 (1次式による最良近似)">
                <p><InlineMath math="L^2(-1,1)" /> で <InlineMath math="t^2" /> を1次以下の多項式で近似する。<InlineMath math="1, t" /> は直交し、<InlineMath math="\langle t^2, 1\rangle = 2/3" />、<InlineMath math="\|1\|^2 = 2" />、<InlineMath math="\langle t^2, t\rangle = 0" /> なので、最良近似は定数 <InlineMath math="1/3" /> である。</p>
            </ContentBox>

            <Figure label="Figure 7.2-2" caption={<><InlineMath math="t^2" /> の最良近似 <InlineMath math="1/3" />。</>}>
                <Fig7_2_4 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">補空間をもつことの特殊性</h2>
            <p className="leading-relaxed">ヒルベルト空間では、すべての閉部分空間が閉補空間をもちます。</p>

            <ContentBox type="corollary" title="Corollary 7.2-2 (閉部分空間は補空間をもつ)">
                <p>ヒルベルト空間の閉部分空間 <InlineMath math="M" /> に対し、商空間 <InlineMath math="H/M" /> は <InlineMath math="M^\perp" /> と等長同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>写像 <InlineMath math="M^\perp \to H/M" />、<InlineMath math="n \mapsto n + M" /> は分解定理より全単射である。<InlineMath math="\displaystyle \|n + M\| = \inf_{m \in M}\|n + m\|" /> であり、<InlineMath math="\|n+m\|^2 = \|n\|^2 + \|m\|^2" /> なので下限は <InlineMath math="\|n\|" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この性質がヒルベルト空間に特有のものであることを注意しておきます。</p>

            <ContentBox type="remark" title="補空間の問題">
                <p>一般のバナッハ空間では、閉部分空間が閉補空間をもつとは限りません。たとえば <InlineMath math="c_0" /> は <InlineMath math="\ell^\infty" /> の中で閉補空間をもちません（フィリップスの定理）。すべての閉部分空間が閉補空間をもつバナッハ空間は、ヒルベルト空間と同型なものに限ることが知られています（リンデンシュトラウス＝ツァフリリの定理）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>閉部分空間 <InlineMath math="M" /> について <InlineMath math="H = M \oplus M^\perp" /> である（Theorem 7.2-1）。</li>
                    <li><InlineMath math="(S^\perp)^\perp" /> は <InlineMath math="S" /> の張る閉部分空間である（Corollary 7.2-1）。</li>
                    <li>直交射影は <InlineMath math="P^2 = P" /> を満たす有界線形作用素である（Theorem 7.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
