import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UnboundedOperatorsBasics() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分作用素や量子力学の位置・運動量の作用素は有界ではなく、空間全体では定義できません。非有界作用素では、定義域の指定が作用素の一部です。本節では閉作用素と共役作用素を定義し、対称と自己共役の違いを調べます。以下、<InlineMath math="H" /> は複素ヒルベルト空間とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定義域と閉作用素</h2>
            <p className="leading-relaxed">線形部分空間 <InlineMath math="D(T)" /> を定義域とする線形作用素 <InlineMath math="T : D(T) \to H" /> を考えます。<InlineMath math="S" /> が <InlineMath math="T" /> の拡張であるとは、<InlineMath math="D(T) \subset D(S)" /> で <InlineMath math="D(T)" /> 上で一致することをいい、<InlineMath math="T \subset S" /> と書きます。閉作用素の定義は Definition 4.5-1 で与えました。</p>

            <ContentBox type="definition" title="Definition 10.6-1 (可閉作用素と閉包)">
                <p>作用素 <InlineMath math="T" /> のグラフ <InlineMath math="G(T) = \{(x, Tx) \mid x \in D(T)\}" /> の <InlineMath math="H \times H" /> における閉包が、ある作用素のグラフになるとき、<InlineMath math="T" /> は<b>可閉（closable）</b>であるという。その作用素を <InlineMath math="T" /> の<b>閉包（closure）</b> <InlineMath math="\overline{T}" /> という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.6-1 (可閉でない作用素)">
                <p><InlineMath math="L^2(0,1)" /> で <InlineMath math="D(T) = C[0,1]" />、<InlineMath math="Tf = f(0)\cdot 1" /> とする。<InlineMath math="f_n(t) = (1-t)^n" /> は <InlineMath math="L^2" /> で <InlineMath math="0" /> に収束するが、<InlineMath math="Tf_n = 1" /> である。<InlineMath math="G(T)" /> の閉包は <InlineMath math="(0,1)" /> を含むので、<InlineMath math="T" /> は可閉でない。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="T" /> が可閉であることは、「<InlineMath math="x_n \to 0" /> かつ <InlineMath math="Tx_n \to y" /> ならば <InlineMath math="y = 0" />」と言い換えられます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共役作用素</h2>
            <p className="leading-relaxed">有界作用素の随伴を、非有界の場合に拡張します。定義域が稠密であることが必要です。</p>

            <ContentBox type="definition" title="Definition 10.6-2 (共役作用素)">
                <p><InlineMath math="D(T)" /> が稠密な作用素 <InlineMath math="T" /> に対し、<InlineMath math="y \in H" /> で、ある <InlineMath math="z \in H" /> が存在して <InlineMath math="\langle Tx, y\rangle = \langle x, z\rangle" />（<InlineMath math="x \in D(T)" />）となるもの全体を <InlineMath math="D(T^\ast)" /> とし、<InlineMath math="T^\ast y = z" /> と定める。<InlineMath math="T^\ast" /> を<b>共役作用素（adjoint）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.6-2 (掛け算作用素)">
                <p>可測関数 <InlineMath math="m" /> に対し <InlineMath math="M_mf = mf" />、<InlineMath math="D(M_m) = \{f \in L^2 \mid mf \in L^2\}" /> とすると、<InlineMath math="M_m^\ast = M_{\overline{m}}" /> で定義域は同じである。<InlineMath math="g \in D(M_m^\ast)" /> に対し、<InlineMath math="|m| \le n" /> の集合に台をもつ <InlineMath math="f" /> で試せば、<InlineMath math="T^\ast g = \overline{m}g" /> がわかる。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="D(T)" /> が稠密なので、<InlineMath math="z" /> はただ1つに定まります。共役作用素のグラフは、直交補空間で表せます。</p>

            <ContentBox type="theorem" title="Theorem 10.6-1 (共役作用素の閉性と閉包)">
                <p><InlineMath math="T" /> を稠密に定義された作用素とする。</p>
                <p>(1) <InlineMath math="T^\ast" /> は閉作用素である。</p>
                <p>(2) <InlineMath math="T" /> が可閉であることは、<InlineMath math="D(T^\ast)" /> が稠密であることと同値で、このとき</p>
                <BlockMath math="\overline{T} = T^{\ast\ast}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H\times H" /> のユニタリ作用素 <InlineMath math="V(x,y) = (-y,x)" /> をとる。定義より <InlineMath math="(y,z) \in G(T^\ast)" /> は <InlineMath math="(y,z) \perp V G(T)" /> と同値なので、<InlineMath math="G(T^\ast) = (VG(T))^\perp" /> は閉である。これが (1) である。</p>
                <p>(2) <InlineMath math="G(T^\ast)^\perp = \overline{VG(T)} = V\overline{G(T)}" /> である。<InlineMath math="D(T^\ast)" /> が稠密ならば <InlineMath math="T^{\ast\ast}" /> が定まり、<InlineMath math="V^2 = -I" /> より</p>
                <BlockMath math="G(T^{\ast\ast}) = V\bigl(G(T^\ast)^\perp\bigr) = \overline{G(T)}" />
                <p>となる。よって <InlineMath math="T" /> は可閉で <InlineMath math="\overline{T} = T^{\ast\ast}" /> である。逆に <InlineMath math="T" /> が可閉で <InlineMath math="v \perp D(T^\ast)" /> とすると、<InlineMath math="(v,0) \in G(T^\ast)^\perp = V\overline{G(T)}" /> である。したがって <InlineMath math="(0,-v) \in \overline{G(T)}" /> となり、可閉性より <InlineMath math="v = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対称作用素と自己共役作用素</h2>
            <p className="leading-relaxed">有界の場合に一致していた2つの概念が、非有界では区別されます。</p>

            <ContentBox type="definition" title="Definition 10.6-3 (対称作用素と自己共役作用素)">
                <p>稠密に定義された <InlineMath math="T" /> が、すべての <InlineMath math="x, y \in D(T)" /> で</p>
                <BlockMath math="\langle Tx,y\rangle = \langle x,Ty\rangle" />
                <p>を満たすとき（すなわち <InlineMath math="T \subset T^\ast" />）<b>対称（symmetric）</b>という。<InlineMath math="T = T^\ast" />（定義域も含めて一致）のとき<b>自己共役（self-adjoint）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 10.6-3 (定義域で変わる性質)">
                <p><InlineMath math="L^2(0,1)" /> で <InlineMath math="Tu = -iu'" /> を考える。定義域を <InlineMath math="\{u \in H^1 \mid u(0) = u(1) = 0\}" /> とすると対称だが、<InlineMath math="T^\ast" /> の定義域は境界条件のない <InlineMath math="H^1" /> になるので自己共役でない。定義域を <InlineMath math="\{u \in H^1 \mid u(0) = u(1)\}" /> にすると自己共役になる。</p>
            </ContentBox>
            <p className="leading-relaxed">対称作用素が自己共役かどうかは、<InlineMath math="T \pm i" /> の値域で判定できます。</p>

            <ContentBox type="theorem" title="Theorem 10.6-2 (自己共役性の判定法)">
                <p>対称作用素 <InlineMath math="T" /> に対し、次は同値である。</p>
                <p>(1) <InlineMath math="T" /> は自己共役である。</p>
                <p>(2) <InlineMath math="T" /> は閉で、</p>
                <BlockMath math="\mathrm{Ker}(T^\ast - i) = \mathrm{Ker}(T^\ast + i) = \{0\}" />
                <p>である。</p>
                <p>(3) 次の2つの値域がともに全体になる。</p>
                <BlockMath math="\mathrm{Ran}(T + i) = \mathrm{Ran}(T - i) = H" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2): <InlineMath math="T = T^\ast" /> は閉である。<InlineMath math="Tx = \pm ix" /> ならば <InlineMath math="\pm i\|x\|^2 = \langle Tx,x\rangle" /> が実数なので <InlineMath math="x = 0" /> である。</p>
                <p>(2) <InlineMath math="\Rightarrow" /> (3): <InlineMath math="\mathrm{Ran}(T+i)^\perp = \mathrm{Ker}(T^\ast - i) = \{0\}" /> より値域は稠密である。対称性より</p>
                <BlockMath math="\|(T + i)x\|^2 = \|Tx\|^2 + \|x\|^2" />
                <p>なので、閉性から値域は閉である。<InlineMath math="T - i" /> も同様である。</p>
                <p>(3) <InlineMath math="\Rightarrow" /> (1): <InlineMath math="y \in D(T^\ast)" /> とする。<InlineMath math="(T - i)x = (T^\ast - i)y" /> となる <InlineMath math="x \in D(T)" /> がある。<InlineMath math="T \subset T^\ast" /> より <InlineMath math="(T^\ast - i)(y - x) = 0" /> である。<InlineMath math="\mathrm{Ker}(T^\ast - i) = \mathrm{Ran}(T+i)^\perp = \{0\}" /> なので <InlineMath math="y = x \in D(T)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">判定法を掛け算作用素に使ってみます。</p>

            <ContentBox type="example" title="Example 10.6-4 (実の掛け算作用素)">
                <p>実数値の <InlineMath math="m" /> の掛け算作用素は自己共役である。<InlineMath math="f \in L^2" /> に対し <InlineMath math="g = f/(m \pm i)" /> は <InlineMath math="g, mg \in L^2" /> を満たすので、<InlineMath math="\mathrm{Ran}(M_m \pm i) = L^2" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="物理学の「エルミート」">
                <p>物理の文献では、対称な作用素をエルミートと呼び、自己共役と区別しないことがあります。しかしスペクトル定理や時間発展が成り立つのは自己共役な場合だけです。定義域、すなわち境界条件の選び方が、物理系の違いを表します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§10.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非有界作用素は定義域とともに考え、グラフの閉包で閉包を定める（Definition 10.6-1）。</li>
                    <li>共役作用素は常に閉で、<InlineMath math="T" /> の可閉性は <InlineMath math="D(T^\ast)" /> の稠密性と同値である（Theorem 10.6-1）。</li>
                    <li>自己共役性は <InlineMath math="\mathrm{Ran}(T \pm i) = H" /> で判定できる（Theorem 10.6-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
