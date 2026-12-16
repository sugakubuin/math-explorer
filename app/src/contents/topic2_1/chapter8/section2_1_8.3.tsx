import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function CauchySchwarzInequality() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                高校数学で <InlineMath math="\vec{a} \cdot \vec{b} = |\vec{a}| |\vec{b}| \cos\theta" /> という内積の定義式を学びました。<br />
                この式において、<InlineMath math="|\cos\theta| \leq 1" /> であることを考えれば、内積の絶対値 <InlineMath math="|\vec{a} \cdot \vec{b}|" /> は、それぞれの長さの積 <InlineMath math="|\vec{a}| |\vec{b}|" /> を超えることはできません。<br />
                この直感を、任意の抽象的な内積空間において厳密に証明したものが、解析学においても極めて重要な<strong>コーシー＝シュワルツの不等式</strong>です。前節の三角不等式の証明でも、この定理が本質的な役割を果たしました。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシー＝シュワルツの不等式</h2>

            <ContentBox type="theorem" title="Theorem 8.3-1 （コーシー＝シュワルツの不等式 / Cauchy-Schwarz Inequality）">
                <p>
                    内積空間 <InlineMath math="V" /> の任意のベクトル <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in V" /> に対して、必ず以下の不等式が成り立つ。
                </p>
                <BlockMath math="|\langle \boldsymbol{x}, \boldsymbol{y} \rangle| \leq \| \boldsymbol{x} \| \| \boldsymbol{y} \|" />
                <p>
                    （等号が成立するための必要十分条件は、<InlineMath math="\boldsymbol{x}" /> と <InlineMath math="\boldsymbol{y}" /> が線形従属であること。すなわち、一方が他方のスカラー倍で表される場合のみ等号が成立する。）
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                コーシー＝シュワルツの不等式は、<InlineMath math="\boldsymbol{x}" /> から <InlineMath math="\boldsymbol{y}" /> 方向の成分を引いた残りのノルムが非負であることから導かれます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{y}=\boldsymbol{0}" /> のときは両辺とも <InlineMath math="0" /> で等号が成り立ち、<InlineMath math="\boldsymbol{x},\boldsymbol{y}" /> は線形従属である。以下 <InlineMath math="\boldsymbol{y}\neq\boldsymbol{0}" /> とし、<InlineMath math="a=\langle\boldsymbol{x},\boldsymbol{y}\rangle/\|\boldsymbol{y}\|^2" />、<InlineMath math="\boldsymbol{z}=\boldsymbol{x}-a\boldsymbol{y}" /> とおく。第1引数に関する線形性より <InlineMath math="\langle\boldsymbol{z},\boldsymbol{y}\rangle=\langle\boldsymbol{x},\boldsymbol{y}\rangle-a\|\boldsymbol{y}\|^2=0" /> であり、<InlineMath math="\langle\boldsymbol{y},\boldsymbol{z}\rangle=\overline{\langle\boldsymbol{z},\boldsymbol{y}\rangle}=0" /> でもある。したがって <InlineMath math="\boldsymbol{x}=\boldsymbol{z}+a\boldsymbol{y}" /> の展開で交差項は消え</p>
                <BlockMath math="\begin{aligned} \|\boldsymbol{x}\|^2 &= \|\boldsymbol{z}\|^2+|a|^2\|\boldsymbol{y}\|^2 \\ &= \|\boldsymbol{z}\|^2+\frac{|\langle\boldsymbol{x},\boldsymbol{y}\rangle|^2}{\|\boldsymbol{y}\|^2} \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="\|\boldsymbol{z}\|^2\geq 0" /> より <InlineMath math="\|\boldsymbol{x}\|^2\|\boldsymbol{y}\|^2\geq|\langle\boldsymbol{x},\boldsymbol{y}\rangle|^2" /> であり、平方根をとって不等式を得る（実内積でも複素内積でも同じ議論が成り立つ）。</p>
                <p className="mt-2">等号成立は <InlineMath math="\|\boldsymbol{z}\|=0" />、すなわち <InlineMath math="\boldsymbol{x}=a\boldsymbol{y}" /> のときに限る。逆に <InlineMath math="\boldsymbol{x}=c\boldsymbol{y}" /> ならば <InlineMath math="|\langle\boldsymbol{x},\boldsymbol{y}\rangle|=|c|\|\boldsymbol{y}\|^2=\|\boldsymbol{x}\|\|\boldsymbol{y}\|" /> であるから等号が成り立つ。したがって等号成立は <InlineMath math="\boldsymbol{x},\boldsymbol{y}" /> が線形従属であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                不等式が実際に成り立つ様子を、具体例で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 8.3-1 （不等式の確認）">
                <p><InlineMath math="\boldsymbol{x}=(1,2,3)" />、<InlineMath math="\boldsymbol{y}=(2,0,1)" /> では <InlineMath math="\langle\boldsymbol{x},\boldsymbol{y}\rangle=2+0+3=5" />、<InlineMath math="\|\boldsymbol{x}\|^2=14" />、<InlineMath math="\|\boldsymbol{y}\|^2=5" /> であるから、<InlineMath math="\langle\boldsymbol{x},\boldsymbol{y}\rangle^2=25\leq 14\cdot 5=70" /> が成り立つ。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-2 （等号の成立）">
                <p><InlineMath math="\boldsymbol{x}=(1,2)" />、<InlineMath math="\boldsymbol{y}=(2,4)=2\boldsymbol{x}" /> では <InlineMath math="\langle\boldsymbol{x},\boldsymbol{y}\rangle=2+8=10" /> で <InlineMath math="\langle\boldsymbol{x},\boldsymbol{y}\rangle^2=100" /> であり、<InlineMath math="\|\boldsymbol{x}\|^2\|\boldsymbol{y}\|^2=5\cdot 20=100" /> と一致する。線形従属なので等号が成立する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-3 （関数空間での確認）">
                <p><InlineMath math="C[0,1]" /> の内積で <InlineMath math="f=1" />、<InlineMath math="g=x" /> とすると、<InlineMath math="\displaystyle \langle f,g\rangle=\int_0^1x\,dx=\frac{1}{2}" />、<InlineMath math="\displaystyle \|f\|^2=\int_0^11\,dx=1" />、<InlineMath math="\displaystyle \|g\|^2=\int_0^1x^2\,dx=\frac{1}{3}" /> である。<InlineMath math="\langle f,g\rangle^2=\frac{1}{4}\leq 1\cdot\frac{1}{3}" /> が成り立つ。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">なす角</h2>

            <p>
                コーシー＝シュワルツの不等式は、私たちに「抽象的なベクトル空間の中に、角度の概念を持ち込む」ことを許可してくれます。
            </p>

            <ContentBox type="definition" title="Definition 8.3-1 （ベクトルのなす角 / Angle Between Vectors）">
                <p>
                    実内積空間 <InlineMath math="V" /> における、2つの非零ベクトル <InlineMath math="\boldsymbol{x}, \boldsymbol{y} \in V" /> （<InlineMath math="\| \boldsymbol{x} \| \neq 0" /> かつ <InlineMath math="\| \boldsymbol{y} \| \neq 0" />）を考える。
                </p>
                <p>
                    コーシー＝シュワルツの不等式 <InlineMath math="|\langle \boldsymbol{x}, \boldsymbol{y} \rangle| \leq \| \boldsymbol{x} \| \| \boldsymbol{y} \|" /> を両辺が正であるため <InlineMath math="\| \boldsymbol{x} \| \| \boldsymbol{y} \|" /> で割ると、
                </p>
                <BlockMath math="\left| \frac{\langle \boldsymbol{x}, \boldsymbol{y} \rangle}{\| \boldsymbol{x} \| \| \boldsymbol{y} \|} \right| \leq 1" />
                <p>すなわち、</p>
                <BlockMath math="-1 \leq \frac{\langle \boldsymbol{x}, \boldsymbol{y} \rangle}{\| \boldsymbol{x} \| \| \boldsymbol{y} \|} \leq 1" />
                <p>
                    が保証される。<br />
                    コサイン関数 <InlineMath math="\cos\theta" /> の値域は <InlineMath math="[-1, 1]" /> であり、<InlineMath math="0 \leq \theta \leq \pi" /> の範囲において <InlineMath math="\cos" /> の値は1対1に対応する。したがって、
                </p>
                <BlockMath math="\cos\theta = \frac{\langle \boldsymbol{x}, \boldsymbol{y} \rangle}{\| \boldsymbol{x} \| \| \boldsymbol{y} \|}" />
                <p>
                    を満たす一意の角度 <InlineMath math="\theta" /> （<InlineMath math="0 \leq \theta \leq \pi" />）を定義することができる。<br />
                    この <InlineMath math="\theta" /> をベクトル <InlineMath math="\boldsymbol{x}" /> と <InlineMath math="\boldsymbol{y}" /> の<b>なす角</b>と呼ぶ。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-4 （なす角の計算）">
                <p><InlineMath math="\boldsymbol{x}=(1,0,1)" /> と <InlineMath math="\boldsymbol{y}=(0,1,1)" /> では <InlineMath math="\langle\boldsymbol{x},\boldsymbol{y}\rangle=1" />、<InlineMath math="\|\boldsymbol{x}\|=\|\boldsymbol{y}\|=\sqrt{2}" /> であるから <InlineMath math="\cos\theta=\frac{1}{2}" /> となり、<InlineMath math="\theta=\frac{\pi}{3}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                なす角を関数に対して考えるとどうなるかを、補足しておきます。
            </p>


            <ContentBox type="remark" title="関数同士の「角度」？">
                <p>
                    この定義を用いると、Example 8.1-3 の定積分で定義された関数の内積においても、<strong>「2つの関数のなす角」</strong>を計算できます。<br />
                    「サインカーブと二次関数のなす角は何度か？」という一見奇妙な問いにも、内積を通して明確な数学的答えを出せます。<br />
                    概念を抽象化することで、このような拡張が可能になります。
                </p>
                
                <p><InlineMath math="C[-\pi,\pi]" /> の内積 <InlineMath math="\displaystyle \int_{-\pi}^{\pi}fg\,dx" /> に関して、<InlineMath math="\sin x" /> と <InlineMath math="\cos x" /> は <InlineMath math="\displaystyle \int_{-\pi}^{\pi}\sin x\cos x\,dx=0" /> であるから <InlineMath math="\cos\theta=0" /> となり、なす角は <InlineMath math="\pi/2" />、すなわち直交する。</p>
                
            </ContentBox>



            <p className="leading-relaxed">
                この節では「コーシー＝シュワルツの不等式」を学びました。大切な点を次に整理します。続く §8.4 では「直交性と直交補空間」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>どんな内積空間でも、「内積の絶対値は、ベクトルの長さの積より大きくならない」という<strong>コーシー＝シュワルツの不等式</strong>が成り立つ（Theorem 8.3-1）。</li>
                    <li>不等式の等号が成立するのは、2つのベクトルが線形従属（同じ方向か反対方向）のときだけである。</li>
                    <li>この不等式が保証する <InlineMath math="[-1, 1]" /> の範囲を利用して、内積とノルムの値からベクトル間の<strong>なす角 <InlineMath math="\theta" /></strong> を厳密に定義することができる（Definition 8.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
