import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExamplesOfNaturalTransformations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、線形代数で出会った2つの対応、行列式と二重双対への埋め込みが自然変換であることを確かめます。あわせて、ベクトル空間とその双対空間の同型が「自然でない」ことの正確な意味を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">行列式の自然性</h2>
            <p className="leading-relaxed">行列式は、どの可換環の上でも同じ多項式で定義されます。この「環によらない定め方」が、自然性として表れます。<InlineMath math="n \geq 1" /> を固定し、Example 2.2-6 の関手 <InlineMath math="\mathrm{GL}_n" /> と <InlineMath math="(-)^{\times}" /> を考えます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (行列式は自然変換)">
                <p>可換環 <InlineMath math="R" /> ごとの行列式 <InlineMath math="\det_R \colon \mathrm{GL}_n(R) \to R^{\times}" /> は、自然変換 <InlineMath math="\det \colon \mathrm{GL}_n \Rightarrow (-)^{\times}" /> をなす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\det_R(MN) = \det_R M \det_R N" /> なので、可逆行列の行列式は単元であり、<InlineMath math="\det_R" /> は群準同型である。環準同型 <InlineMath math="f \colon R \to S" /> と <InlineMath math="M = (m_{ij})" /> に対し、<InlineMath math="f" /> は和と積と <InlineMath math="\pm 1" /> を保つので次が成り立つ。</p>
                <BlockMath math="\begin{aligned} f(\det_R M) &= \sum_{\sigma} \mathrm{sgn}(\sigma) \prod_i f(m_{i \sigma(i)}) \\ &= \det_S (f(M)) \end{aligned}" />
                <p>ここで <InlineMath math="\sigma" /> は <InlineMath math="n" /> 次の置換全体を動く。これは自然性の等式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">自然性は、計算にそのまま役立ちます。</p>

            <ContentBox type="example" title="Example 3.2-1 (法をとる計算)">
                <p>整数行列 <InlineMath math="M" /> の成分を素数 <InlineMath math="p" /> を法として還元した行列の行列式は、<InlineMath math="\det M" /> を <InlineMath math="p" /> で割った余りに等しい。これは <InlineMath math="f \colon \mathbb{Z} \to \mathbb{Z}/p" /> についての自然性である。たとえば <InlineMath math="\det M = 7" /> ならば、<InlineMath math="\mathbb{Z}/7" /> 上で <InlineMath math="M" /> は可逆でなく、<InlineMath math="\mathbb{Z}/5" /> 上では可逆である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二重双対への埋め込み</h2>
            <p className="leading-relaxed">ベクトル空間 <InlineMath math="V" /> の元 <InlineMath math="x" /> は、線形汎関数 <InlineMath math="\varphi" /> を <InlineMath math="\varphi(x)" /> に送ることで、<InlineMath math="V^{\ast}" /> の上の線形汎関数とみなせます。基底を選ばないこの定め方が自然性をもつことを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (二重双対への自然な埋め込み)">
                <p><InlineMath math="\mathrm{ev}_V \colon V \to V^{\ast\ast}" /> を <InlineMath math="\mathrm{ev}_V(x)(\varphi) = \varphi(x)" /> で定める。次が成り立つ。</p>
                <p>(1) <InlineMath math="\mathrm{ev}" /> は自然変換 <InlineMath math="\mathrm{Id} \Rightarrow (-)^{\ast\ast}" /> である。</p>
                <p>(2) 有限次元の圏 <InlineMath math="\mathbf{FinVect}_k" /> の上では、<InlineMath math="\mathrm{ev}" /> は自然同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f \colon V \to W" />、<InlineMath math="x \in V" />、<InlineMath math="\psi \in W^{\ast}" /> とする。<InlineMath math="f^{\ast\ast}(\xi) = \xi \circ f^{\ast}" /> なので次が成り立つ。</p>
                <BlockMath math="\begin{aligned} f^{\ast\ast}(\mathrm{ev}_V x)(\psi) &= (\mathrm{ev}_V x)(\psi \circ f) \\ &= \psi(f(x)) \\ &= \mathrm{ev}_W(f x)(\psi) \end{aligned}" />
                <p>よって <InlineMath math="f^{\ast\ast}\, \mathrm{ev}_V = \mathrm{ev}_W\, f" /> である。</p>
                <p>(2) <InlineMath math="x \neq 0" /> ならば、<InlineMath math="x" /> を含む基底をとると <InlineMath math="\varphi(x) \neq 0" /> となる <InlineMath math="\varphi" /> がある。よって <InlineMath math="\mathrm{ev}_V" /> は単射である。<InlineMath math="\dim V^{\ast\ast} = \dim V" /> が有限なので、<InlineMath math="\mathrm{ev}_V" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">有限次元では <InlineMath math="V" /> と <InlineMath math="V^{\ast}" /> も同じ次元をもつので同型です。しかしその同型は、基底の取り方に依存します。これを正確に述べるには注意が必要です。<InlineMath math="V \mapsto V^{\ast}" /> は反変なので、恒等関手とはそのまま比較できません。そこで射を同型写像に限り、<InlineMath math="f" /> には <InlineMath math="(f^{-1})^{\ast}" /> を対応させます。</p>

            <ContentBox type="example" title="Example 3.2-2 (比較のための圏と関手)">
                <p>有限次元ベクトル空間と線形同型写像からなる圏を <InlineMath math="\mathbf{I}" /> とする。<InlineMath math="D V = V^{\ast}" />、<InlineMath math="D f = (f^{-1})^{\ast}" /> とおくと、<InlineMath math="D \colon \mathbf{I} \to \mathbf{I}" /> は共変関手である。<InlineMath math="(g f)^{-1} = f^{-1} g^{-1}" /> と、<InlineMath math="(-)^{\ast}" /> が順序を逆にすることから、<InlineMath math="D(g f) = D g\, D f" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">この共変関手と恒等関手の間には、自然同型がありません。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (双対空間との同型は自然でない)">
                <p>Example 3.2-2 の関手 <InlineMath math="D" /> と恒等関手 <InlineMath math="\mathrm{Id}_{\mathbf{I}}" /> の間に、自然同型は存在しない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>自然同型 <InlineMath math="\theta \colon \mathrm{Id} \Rightarrow D" /> があるとし、<InlineMath math="\dim V = 3" /> の空間をとる。<InlineMath math="B(x, y) = \theta_V(x)(y)" /> は非退化な双線形形式である。<InlineMath math="f \in \mathrm{GL}(V)" /> についての自然性 <InlineMath math="(f^{-1})^{\ast} \theta_V = \theta_V f" /> は、次と同値である。</p>
                <BlockMath math="B(f x, f y) = B(x, y)" />
                <p><InlineMath math="x \neq 0" /> を固定する。<InlineMath math="y, y'" /> がともに <InlineMath math="x" /> の張る直線の外にあれば、<InlineMath math="f x = x" />、<InlineMath math="f y = y'" /> となる <InlineMath math="f" /> がとれる。よって <InlineMath math="B(x, y)" /> は直線の外の <InlineMath math="y" /> によらない定数 <InlineMath math="c" /> である。<InlineMath math="x, y, z" /> を基底とすると、<InlineMath math="y + z" /> も直線の外にあるので、<InlineMath math="c = B(x, y + z) = 2c" />、すなわち <InlineMath math="c = 0" /> である。直線の外の元は <InlineMath math="V" /> を張るので <InlineMath math="B(x, -) = 0" /> となり、非退化性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="V \cong V^{\ast}" /> は対象ごとには成り立ちますが、すべての同型写像と整合するように選ぶことはできません。内積を固定すれば同型が定まりますが、それは内積という追加の構造を保つ写像に射を制限したことになります。</p>

            <ContentBox type="remark" title="自然性は「選択がいらない」ことの目安">
                <p><InlineMath math="\mathrm{ev}_V" /> の定義には、基底も内積も使いません。一般に、追加の選択なしに書ける対応は自然変換になることが多いです。ただし、これは目安にすぎません。自然かどうかは、定義にある可換性を実際に確かめて判断します。</p>
            </ContentBox>
            <p className="leading-relaxed">次節では、関手と自然変換そのものが圏をなすことを示し、圏同値を定義します。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>行列式は <InlineMath math="\mathrm{GL}_n" /> から単元群への自然変換である。</li>
                    <li><InlineMath math="V \to V^{\ast\ast}" /> は自然変換で、有限次元では自然同型である。</li>
                    <li><InlineMath math="V \cong V^{\ast}" /> は、同型写像に限っても自然には選べない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
