import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CauchyIntegralFormula() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                コーシーの積分定理から、正則関数の驚くべき性質が次々に導かれます。その出発点が、本節で示すコーシーの積分公式です。この公式は、円板の内部での正則関数の値が境界の円周上の値だけで決まることを主張します。さらにこの公式から、正則関数は何回でも微分でき、局所的に冪級数で表されることがわかります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">鍵となるのは、<InlineMath math="1/(\zeta - z)" /> という単純な形の関数です。コーシーの積分定理を使うと、積分路を点 <InlineMath math="z" /> のまわりの小さな円に縮めることができ、そこでは <InlineMath math="f" /> の値がほとんど <InlineMath math="f(z)" /> に等しくなります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">コーシーの積分公式</h2>

            <p>
                円板の内部の1点 <InlineMath math="z" /> での値を、円周上の積分で表します。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (円板に対するコーシーの積分公式)">
                <p><InlineMath math="f" /> を開集合 <InlineMath math="U" /> 上の正則関数とし、閉円板 <InlineMath math="\overline{D}(c, r)" /> が <InlineMath math="U" /> に含まれるとする。<InlineMath math="C" /> を正の向きの円周 <InlineMath math="|\zeta - c| = r" /> とすると、<InlineMath math="|z - c| < r" /> を満たす任意の <InlineMath math="z" /> に対して</p>
                <BlockMath math="f(z) = \frac{1}{2\pi i}\oint_C \frac{f(\zeta)}{\zeta - z}\,d\zeta" />
                <p className="mt-2">が成り立つ。これを<b>コーシーの積分公式（Cauchy's integral formula）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>§1.4 で述べたように、<InlineMath math="r' > r" /> で <InlineMath math="D(c, r') \subset U" /> となるものがある。<InlineMath math="z" /> を固定し</p>
                <BlockMath math="\begin{aligned} g(\zeta) &= \frac{f(\zeta) - f(z)}{\zeta - z} \quad (\zeta \neq z), \\ g(z) &= f'(z) \end{aligned}" />
                <p className="mt-2">とおく。<InlineMath math="g" /> は <InlineMath math="D(c, r') \setminus \{z\}" /> 上で正則であり、<InlineMath math="f" /> が <InlineMath math="z" /> で複素微分可能なので <InlineMath math="g" /> は <InlineMath math="z" /> で連続である。<InlineMath math="D(c, r')" /> は凸なので、Theorem 4.3-1 より <InlineMath math="\displaystyle \oint_C g\,d\zeta = 0" /> である。したがって</p>
                <BlockMath math="\oint_C \frac{f(\zeta)}{\zeta - z}\,d\zeta = f(z)\oint_C \frac{d\zeta}{\zeta - z} = 2\pi i\,n(C, z)f(z)" />
                <p className="mt-2">であり、Proposition 4.4-2 より <InlineMath math="n(C, z) = 1" /> なので主張が成り立つ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                コーシーの積分公式を使うと、被積分関数が円周の内部に分母の零点をもつ積分が計算できます。
            </p>

            <ContentBox type="example" title="Example 5.1-1 (積分公式による計算)">
                <p><InlineMath math="e^z" /> は整関数で、<InlineMath math="1" /> は円周 <InlineMath math="|z| = 2" /> の内部にあるので</p>
                <BlockMath math="\oint_{|z| = 2} \frac{e^z}{z - 1}\,dz = 2\pi i\,e^1 = 2\pi ie" />
                <p className="mt-2">である。次に <InlineMath math="\displaystyle \oint_{|z| = 2} \cos z/(z(z - 3))\,dz" /> を考える。<InlineMath math="f(z) = \cos z/(z - 3)" /> とおくと、<InlineMath math="f" /> は <InlineMath math="D(0, 3)" /> 上で正則で、<InlineMath math="\overline{D}(0, 2) \subset D(0, 3)" /> である。被積分関数は <InlineMath math="f(z)/z" /> なので、Theorem 5.1-1 を <InlineMath math="z = 0" /> に用いて</p>
                <BlockMath math="\begin{aligned} \oint_{|z| = 2} \frac{\cos z}{z(z - 3)}\,dz &= 2\pi i\,f(0) \\ &= 2\pi i \cdot \frac{1}{-3} = -\frac{2\pi i}{3} \end{aligned}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                この公式は、計算の道具である以上に、正則関数の本性を表しています。
            </p>

            <ContentBox type="remark" title="境界の値が内部の値を決める">
                <p>コーシーの積分公式の右辺には、円周 <InlineMath math="C" /> 上の <InlineMath math="f" /> の値しか現れません。したがって、2つの正則関数が円周 <InlineMath math="C" /> 上で一致すれば、円板の内部でも一致します。実関数ではこのようなことは起こりません。たとえば区間の両端で同じ値をとる滑らかな関数は、内部ではいくらでも異なる値をとれます。正則関数の値がこれほど強く互いに拘束されていることを、複素解析では<b>剛性</b>と呼ぶことがあります。本章の以下の定理（グルサの公式、リウヴィルの定理、最大値原理、一致の定理）は、すべてこの剛性の現れです。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">公式の右辺では、変数 <InlineMath math="z" /> は分母の簡単な式の中にしか現れません。<InlineMath math="z" /> についての微分を、積分の中で行える形をしているのです。この観察を厳密にします。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">グルサの公式</h2>

            <p>
                コーシーの積分公式の被積分関数 <InlineMath math="f(\zeta)/(\zeta - z)" /> では、<InlineMath math="z" /> は分母にしか現れません。そこで <InlineMath math="1/(\zeta - z)" /> を <InlineMath math="z" /> の冪級数に展開すると、<InlineMath math="f" /> 自身が冪級数で表されます。
            </p>

            <ContentBox type="lemma" title="Lemma 5.1-1 (コーシー型積分の冪級数展開)">
                <p><InlineMath math="C" /> を正の向きの円周 <InlineMath math="|\zeta - c| = r" /> とし、<InlineMath math="\varphi" /> を <InlineMath math="C" /> 上の連続関数とする。<InlineMath math="|z - c| < r" /> に対し</p>
                <BlockMath math="\begin{aligned} \frac{1}{2\pi i}\oint_C \frac{\varphi(\zeta)}{\zeta - z}\,d\zeta &= \sum_{n=0}^{\infty} b_n (z - c)^n, \\ b_n &= \frac{1}{2\pi i}\oint_C \frac{\varphi(\zeta)}{(\zeta - c)^{n+1}}\,d\zeta \end{aligned}" />
                <p className="mt-2">が成り立ち、右辺の冪級数の収束半径は <InlineMath math="r" /> 以上である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z" /> を固定し、<InlineMath math="q = |z - c|/r < 1" /> とおく。<InlineMath math="\zeta \in C" /> に対し <InlineMath math="|(z - c)/(\zeta - c)| = q" /> なので、等比級数（Example 2.2-2）より</p>
                <BlockMath math="\begin{aligned} \frac{1}{\zeta - z} &= \frac{1}{(\zeta - c) - (z - c)} \\ &= \frac{1}{\zeta - c} \cdot \frac{1}{1 - \frac{z - c}{\zeta - c}} \\ &= \sum_{n=0}^{\infty} \frac{(z - c)^n}{(\zeta - c)^{n+1}} \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="\displaystyle M = \max_C |\varphi|" /> とすると、<InlineMath math="\zeta \in C" /> について <InlineMath math="|\varphi(\zeta)(z - c)^n/(\zeta - c)^{n+1}| \le Mq^n/r" /> であり、<InlineMath math="\sum Mq^n/r < \infty" /> なので、M 判定法より <InlineMath math="\varphi(\zeta)/(\zeta - z) = \sum \varphi(\zeta)(z - c)^n/(\zeta - c)^{n+1}" /> は <InlineMath math="\zeta" /> について <InlineMath math="C" /> 上で一様収束する。Proposition 4.1-3 より項別に積分でき、主張の等式を得る。また ML 不等式より <InlineMath math="|b_n| \le \frac{1}{2\pi} \cdot \frac{M}{r^{n+1}} \cdot 2\pi r = M/r^n" /> なので <InlineMath math="|b_n| r^n" /> は有界であり、収束半径は <InlineMath math="r" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この補題をコーシーの積分公式と組み合わせると、正則関数の高階導関数が得られます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (グルサの公式)">
                <p><InlineMath math="f" /> を開集合 <InlineMath math="U" /> 上の正則関数とする。このとき <InlineMath math="f" /> は <InlineMath math="U" /> 上で何回でも複素微分可能であり、各導関数 <InlineMath math="f^{(n)}" /> も <InlineMath math="U" /> 上で正則である。さらに <InlineMath math="\overline{D}(c, r) \subset U" />、<InlineMath math="C" /> を正の向きの円周 <InlineMath math="|\zeta - c| = r" /> とすると、<InlineMath math="|z - c| < r" /> に対して</p>
                <BlockMath math="\begin{aligned} f^{(n)}(z) &= \frac{n!}{2\pi i}\oint_C \frac{f(\zeta)}{(\zeta - z)^{n+1}}\,d\zeta \\ &\qquad (n = 0, 1, 2, \ldots) \end{aligned}" />
                <p className="mt-2">が成り立つ。これを<b>グルサの公式（Goursat's formula）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\overline{D}(c, r) \subset U" /> とする。Theorem 5.1-1 と Lemma 5.1-1（<InlineMath math="\varphi = f" />）より、<InlineMath math="D(c, r)" /> 上で <InlineMath math="f(z) = \sum b_n (z - c)^n" /> と冪級数で表される。Theorem 2.3-1 より <InlineMath math="f" /> は <InlineMath math="D(c, r)" /> 上で何回でも複素微分可能で</p>
                <BlockMath math="f^{(n)}(c) = n!\,b_n = \frac{n!}{2\pi i}\oint_C \frac{f(\zeta)}{(\zeta - c)^{n+1}}\,d\zeta" />
                <p className="mt-2">である。<InlineMath math="U" /> の各点はこのような円板の中心にとれるので、<InlineMath math="f" /> は <InlineMath math="U" /> 上で何回でも複素微分可能であり、各 <InlineMath math="f^{(n)}" /> は複素微分可能、すなわち正則である。また円の中心 <InlineMath math="z = c" /> では公式が示された。</p>
                <p className="mt-2">一般の <InlineMath math="|z - c| < r" /> については、<InlineMath math="0 < \rho < r - |z - c|" /> をとると <InlineMath math="\overline{D}(z, \rho) \subset D(c, r) \subset U" /> なので、前段を円周 <InlineMath math="|\zeta - z| = \rho" /> に適用して</p>
                <BlockMath math="f^{(n)}(z) = \frac{n!}{2\pi i}\oint_{|\zeta - z| = \rho} \frac{f(\zeta)}{(\zeta - z)^{n+1}}\,d\zeta" />
                <p className="mt-2">を得る。被積分関数は <InlineMath math="U \setminus \{z\}" /> 上で正則であり、Proposition 4.4-2 (1) より円周 <InlineMath math="|\zeta - z| = \rho" /> と <InlineMath math="C" /> は <InlineMath math="U \setminus \{z\}" /> 内で閉曲線としてホモトープである。Theorem 4.4-1 より右辺の積分は <InlineMath math="C" /> 上の積分に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                グルサの公式は、分母が <InlineMath math="(z - a)^{n+1}" /> の形の積分の計算に使えます。
            </p>

            <ContentBox type="example" title="Example 5.1-2 (グルサの公式による計算)">
                <p><InlineMath math="f(z) = e^{2z}" /> とすると <InlineMath math="f'''(z) = 8e^{2z}" /> なので、<InlineMath math="n = 3" /> の公式より</p>
                <BlockMath math="\oint_{|z| = 1} \frac{e^{2z}}{z^4}\,dz = \frac{2\pi i}{3!}f'''(0) = \frac{2\pi i \cdot 8}{6} = \frac{8\pi i}{3}" />
                <p className="mt-2">である。また <InlineMath math="g(z) = z^3" /> とすると <InlineMath math="g'(1) = 3" /> なので、<InlineMath math="n = 1" /> の公式より <InlineMath math="\displaystyle \oint_{|z| = 2} z^3/(z - 1)^2\,dz = 2\pi i\,g'(1) = 6\pi i" /> である。</p>

            </ContentBox>

            <p>
                グルサの公式に ML 不等式を適用すると、導関数の大きさが関数の大きさで評価されます。
            </p>

            <ContentBox type="corollary" title="Corollary 5.1-1 (コーシーの評価式)">
                <p><InlineMath math="f" /> が <InlineMath math="\overline{D}(c, r)" /> を含む開集合上で正則で、円周 <InlineMath math="|z - c| = r" /> 上で <InlineMath math="|f| \le M" /> ならば</p>
                <BlockMath math="|f^{(n)}(c)| \le \frac{n!\,M}{r^n} \qquad (n = 0, 1, 2, \ldots)" />
                <p className="mt-2">が成り立つ。これを<b>コーシーの評価式（Cauchy's estimates）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>グルサの公式で <InlineMath math="z = c" /> とし、ML 不等式を用いると</p>
                <BlockMath math="|f^{(n)}(c)| \le \frac{n!}{2\pi} \cdot \frac{M}{r^{n+1}} \cdot 2\pi r = \frac{n!\,M}{r^n}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                グルサの公式によって、コーシーの積分公式を一般の閉曲線に拡張することもできます。
            </p>

            <ContentBox type="corollary" title="Corollary 5.1-2 (一般形のコーシーの積分公式)">
                <p><InlineMath math="U" /> を単連結領域、<InlineMath math="f" /> を <InlineMath math="U" /> 上の正則関数、<InlineMath math="\gamma" /> を <InlineMath math="U" /> 内の閉曲線とする。<InlineMath math="z \in U \setminus \gamma^*" /> に対して</p>
                <BlockMath math="n(\gamma, z)f(z) = \frac{1}{2\pi i}\oint_\gamma \frac{f(\zeta)}{\zeta - z}\,d\zeta" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(\zeta) = (f(\zeta) - f(z))/(\zeta - z)" />（<InlineMath math="\zeta \neq z" />）、<InlineMath math="g(z) = f'(z)" /> とおく。<InlineMath math="g" /> は <InlineMath math="U \setminus \{z\}" /> 上で正則である。また Theorem 5.1-2 の証明より、ある <InlineMath math="\rho > 0" /> について <InlineMath math="D(z, \rho)" /> 上で <InlineMath math="\displaystyle f(\zeta) = \sum_{n \ge 0} b_n (\zeta - z)^n" />、<InlineMath math="b_1 = f'(z)" /> と表されるので、<InlineMath math="D(z, \rho)" /> 上で <InlineMath math="\displaystyle g(\zeta) = \sum_{n \ge 1} b_n (\zeta - z)^{n-1}" /> であり（<InlineMath math="\zeta = z" /> でも成り立つ）、Theorem 2.3-1 より <InlineMath math="g" /> は <InlineMath math="z" /> でも正則である。Corollary 4.4-1 より <InlineMath math="\displaystyle \oint_\gamma g\,d\zeta = 0" /> なので、<InlineMath math="\displaystyle \oint_\gamma f(\zeta)/(\zeta - z)\,d\zeta = f(z)\oint_\gamma d\zeta/(\zeta - z) = 2\pi i\,n(\gamma, z)f(z)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                最後に、§2.4 で残しておいた仮定を外します。
            </p>

            <ContentBox type="remark" title="正則関数の滑らかさ">
                <p>Theorem 5.1-2 より、正則関数 <InlineMath math="f = u + iv" /> の導関数 <InlineMath math="f'" /> も正則であり、とくに連続です。Theorem 2.4-1 より <InlineMath math="f' = u_x + iv_x = v_y - iu_y" /> なので、<InlineMath math="u" />、<InlineMath math="v" /> の1階偏導関数は連続であり、<InlineMath math="f''" />、<InlineMath math="f'''" /> についても同様に考えると、<InlineMath math="u" />、<InlineMath math="v" /> は何回でも偏微分できて偏導関数はすべて連続、すなわち <InlineMath math="C^\infty" /> 級です。したがって Theorem 2.4-3 の <InlineMath math="C^2" /> 級の仮定は不要であり、正則関数の実部と虚部は常に調和関数です。実関数では、1回微分可能でも2回微分可能とは限りません（<InlineMath math="x|x|" /> など）。「1回複素微分可能なら何回でも微分可能」という性質は、複素解析に特有のものです。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コーシーの積分公式 <InlineMath math="\displaystyle f(z) = \frac{1}{2\pi i}\oint_C f(\zeta)/(\zeta - z)\,d\zeta" /> により、円板内部の値は円周上の値で決まる。</li>
                    <li>正則関数は何回でも微分でき、グルサの公式 <InlineMath math="\displaystyle f^{(n)}(z) = \frac{n!}{2\pi i}\oint_C f(\zeta)/(\zeta - z)^{n+1}\,d\zeta" /> が成り立つ。</li>
                    <li>コーシーの評価式 <InlineMath math="|f^{(n)}(c)| \le n!M/r^n" /> が成り立つ。</li>
                    <li>単連結領域では、一般の閉曲線について <InlineMath math="\displaystyle n(\gamma, z)f(z) = \frac{1}{2\pi i}\oint_\gamma f(\zeta)/(\zeta - z)\,d\zeta" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
