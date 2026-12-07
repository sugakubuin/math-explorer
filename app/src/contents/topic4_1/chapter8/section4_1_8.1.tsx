import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AdjointOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">行列の転置共役にあたる操作を、ヒルベルト空間の有界作用素に定義します。これが随伴作用素です。作用素を内積の反対側へ移すこの操作は、作用素の分類とスペクトル理論の基礎になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">随伴の存在と一意性</h2>
            <p className="leading-relaxed">有限次元では、行列 <InlineMath math="A" /> に対し <InlineMath math="\langle Ax, y\rangle = \langle x, A^\ast y\rangle" /> が成り立ちました。無限次元では、リースの表現定理がこのような作用素の存在を保証します。</p>

            <ContentBox type="theorem" title="Theorem 8.1-1 (随伴作用素の存在)">
                <p><InlineMath math="H, K" /> をヒルベルト空間、<InlineMath math="T \in B(H,K)" /> とする。すべての <InlineMath math="x \in H" />、<InlineMath math="y \in K" /> に対して</p>
                <BlockMath math="\langle Tx, y\rangle = \langle x, T^\ast y\rangle" />
                <p>を満たす <InlineMath math="T^\ast \in B(K,H)" /> がただ1つ存在し、</p>
                <BlockMath math="\|T^\ast\| = \|T\|" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \in K" /> を固定すると、<InlineMath math="x \mapsto \langle Tx, y\rangle" /> は <InlineMath math="H" /> 上の有界線形汎関数である。リースの定理（Theorem 7.5-1）より <InlineMath math="\langle Tx,y\rangle = \langle x, z\rangle" /> となる <InlineMath math="z" /> がただ1つあるので、<InlineMath math="T^\ast y = z" /> と定める。一意性から <InlineMath math="T^\ast" /> は線形である。また</p>
                <BlockMath math="\|T^\ast y\| = \sup_{\|x\| \le 1}|\langle Tx, y\rangle| \le \|T\|\,\|y\|" />
                <p>より <InlineMath math="\|T^\ast\| \le \|T\|" /> である。定義式の複素共役は <InlineMath math="T^{\ast\ast} = T" /> を示すので、<InlineMath math="\|T\| \le \|T^\ast\|" /> でもある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この <InlineMath math="T^\ast" /> を <InlineMath math="T" /> の<b>随伴作用素（adjoint operator）</b>、または<b>共役作用素</b>といいます。具体例で計算してみます。</p>

            <ContentBox type="example" title="Example 8.1-1 (行列とシフト)">
                <p><InlineMath math="\mathbb{C}^n" /> の行列 <InlineMath math="A" /> の随伴は転置共役 <InlineMath math="\overline{A}^{\mathsf{T}}" /> である。<InlineMath math="\ell^2" /> の右シフト <InlineMath math="S_r" /> と左シフト <InlineMath math="S_l" /> は</p>
                <BlockMath math="\langle S_r x, y\rangle = \sum_{n=1}^\infty x_n\overline{y_{n+1}} = \langle x, S_l y\rangle" />
                <p>より <InlineMath math="S_r^\ast = S_l" /> を満たす。</p>
            </ContentBox>
            <p className="leading-relaxed">積分作用素の随伴は、核の転置共役です。</p>

            <ContentBox type="example" title="Example 8.1-2 (積分作用素と掛け算作用素)">
                <p><InlineMath math="L^2" /> の核 <InlineMath math="k" /> をもつ積分作用素の随伴は、核 <InlineMath math="k^\ast(s,t) = \overline{k(t,s)}" /> の積分作用素である（フビニの定理）。掛け算作用素 <InlineMath math="M_m f = mf" /> の随伴は <InlineMath math="M_{\overline{m}}" /> である。ヴォルテラ作用素 <InlineMath math="\displaystyle Vf(t) = \int_0^t f" /> の随伴は <InlineMath math="\displaystyle V^\ast g(s) = \int_s^1 g" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">随伴の性質</h2>
            <p className="leading-relaxed">随伴をとる操作は、次の代数的な規則を満たします。</p>

            <ContentBox type="theorem" title="Theorem 8.1-2 (随伴の代数的性質)">
                <p><InlineMath math="S, T" /> を有界作用素、<InlineMath math="\alpha" /> をスカラーとする（和と積が定義できるとする）。次が成り立つ。</p>
                <p>(1) <InlineMath math="(S+T)^\ast = S^\ast + T^\ast" />、<InlineMath math="(\alpha T)^\ast = \overline{\alpha}T^\ast" /></p>
                <p>(2) <InlineMath math="(ST)^\ast = T^\ast S^\ast" />、<InlineMath math="T^{\ast\ast} = T" /></p>
                <p>(3) 次の<b>C*恒等式</b>が成り立つ。</p>
                <BlockMath math="\|T^\ast T\| = \|T\|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)(2) は定義式から内積を移し替え、随伴の一意性を使う。(3) <InlineMath math="\|T^\ast T\| \le \|T^\ast\|\,\|T\| = \|T\|^2" /> である。逆向きは</p>
                <BlockMath math="\|Tx\|^2 = \langle T^\ast Tx, x\rangle \le \|T^\ast T\|\,\|x\|^2" />
                <p>による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(2) から、<InlineMath math="T" /> が可逆ならば <InlineMath math="T^\ast" /> も可逆で <InlineMath math="(T^\ast)^{-1} = (T^{-1})^\ast" /> となることもわかります。次に、随伴と核・値域の関係を述べます。</p>

            <ContentBox type="theorem" title="Theorem 8.1-3 (核と値域の関係)">
                <p><InlineMath math="T \in B(H,K)" /> に対して、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \mathrm{Ker}\,T^\ast &= (\mathrm{Ran}\,T)^\perp, \\ \overline{\mathrm{Ran}\,T} &= (\mathrm{Ker}\,T^\ast)^\perp \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y \in \mathrm{Ker}\,T^\ast" /> は、すべての <InlineMath math="x" /> で <InlineMath math="\langle x, T^\ast y\rangle = 0" />、すなわち <InlineMath math="\langle Tx, y\rangle = 0" /> と同値である。これが第1の式である。両辺の直交補空間をとり、Corollary 7.2-1 を使うと第2の式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この関係は、方程式 <InlineMath math="Tx = y" /> の可解条件を与えます。値域が閉ならば、「<InlineMath math="y" /> が <InlineMath math="T^\ast" /> の核に直交すること」が解をもつための必要十分条件です。</p>

            <ContentBox type="example" title="Example 8.1-3 (可解条件)">
                <p>右シフトでは <InlineMath math="\mathrm{Ker}\,S_r^\ast = \mathrm{Ker}\,S_l = \mathbb{K}e_1" /> である。値域は閉なので、<InlineMath math="S_r x = y" /> が解をもつのは <InlineMath math="y \perp e_1" />、すなわち <InlineMath math="y_1 = 0" /> のときである。</p>
            </ContentBox>
            <p className="leading-relaxed">値域が閉でない場合は、直交条件だけでは解の存在は保証されません。</p>

            <ContentBox type="example" title="Example 8.1-4 (値域が閉でない場合)">
                <p><InlineMath math="\ell^2" /> の <InlineMath math="Tx = (x_n/n)" /> は <InlineMath math="T^\ast = T" />、<InlineMath math="\mathrm{Ker}\,T^\ast = \{0\}" /> だが、<InlineMath math="y = (1/n) \in \ell^2" /> に対し <InlineMath math="Tx = y" /> は解をもたない（<InlineMath math="x = (1,1,\ldots)" /> は <InlineMath math="\ell^2" /> に属さない）。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="双対作用素との関係">
                <p>第5章の双対作用素は <InlineMath math="K^\ast" /> から <InlineMath math="H^\ast" /> への作用素でした。リースの対応 <InlineMath math="H \cong H^\ast" /> で同一視すると、本節の随伴作用素になります。ただしこの対応は共役線形なので、<InlineMath math="(\alpha T)^\ast" /> は双対作用素では <InlineMath math="\alpha" /> 倍、随伴作用素では <InlineMath math="\overline{\alpha}" /> 倍になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>随伴作用素は <InlineMath math="\langle Tx,y\rangle = \langle x,T^\ast y\rangle" /> で定まり、<InlineMath math="\|T^\ast\| = \|T\|" /> である（Theorem 8.1-1）。</li>
                    <li><InlineMath math="(ST)^\ast = T^\ast S^\ast" /> と C*恒等式 <InlineMath math="\|T^\ast T\| = \|T\|^2" /> が成り立つ（Theorem 8.1-2）。</li>
                    <li><InlineMath math="\mathrm{Ker}\,T^\ast = (\mathrm{Ran}\,T)^\perp" /> は方程式の可解条件を与える（Theorem 8.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
