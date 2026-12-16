import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_2_1 } from '../figures/Figures';

export default function ResidueTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §7.1 で、1つの特異点のまわりの小さな円周上の積分が留数で表されることを見ました。本節では、有限個の特異点を囲む一般の閉曲線についても、積分が留数の和で表されることを示します。これが留数定理であり、コーシーの積分定理と積分公式を包括する定理です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">コーシーの積分定理は特異点がない場合を、積分公式は特異点が1つの特別な場合を扱っていました。特異点がいくつあっても通用する一般的な公式を作るのが、この節の目標です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">留数定理</h2>

            <p>
                各特異点が積分に寄与する分は、その点のまわりの回転数と留数の積です。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (留数定理)">
                <p><InlineMath math="U" /> を単連結領域、<InlineMath math="S = \{c_1, \ldots, c_k\}" /> を <InlineMath math="U" /> の有限部分集合とし、<InlineMath math="f" /> を <InlineMath math="U \setminus S" /> 上の正則関数とする。<InlineMath math="\gamma" /> が <InlineMath math="U \setminus S" /> 内の閉曲線ならば</p>
                <BlockMath math="\oint_\gamma f(z)\,dz = 2\pi i\sum_{j=1}^{k} n(\gamma, c_j)\,\mathrm{Res}(f; c_j)" />
                <p className="mt-2">が成り立つ。これを<b>留数定理（residue theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="c_j" /> は <InlineMath math="f" /> の孤立特異点であり、そのまわりのローラン展開の主要部を <InlineMath math="\displaystyle P_j(z) = \sum_{n \ge 1} a_{j,n}(z - c_j)^{-n}" /> とする。Theorem 6.1-1 の証明で見たように、主要部は <InlineMath math="w = 1/(z - c_j)" /> の冪級数としてすべての <InlineMath math="w" /> で収束するので、<InlineMath math="P_j" /> は <InlineMath math="\mathbb{C} \setminus \{c_j\}" /> 上で正則であり（Theorem 2.3-1 と連鎖律）、<InlineMath math="c_j" /> から離れた集合（とくに <InlineMath math="\gamma^*" />）の上で一様収束する。</p>
                <p className="mt-2"><InlineMath math="\displaystyle g = f - \sum_{j=1}^{k} P_j" /> とおくと、<InlineMath math="g" /> は <InlineMath math="U \setminus S" /> 上で正則である。<InlineMath math="c_j" /> の近くでは <InlineMath math="f - P_j" /> は <InlineMath math="f" /> の正則部に等しく、<InlineMath math="i \neq j" /> の <InlineMath math="P_i" /> は <InlineMath math="c_j" /> の近くで正則なので、<InlineMath math="c_j" /> は <InlineMath math="g" /> の除去可能特異点である。これらを除去すると <InlineMath math="g" /> は <InlineMath math="U" /> 上で正則になり、Corollary 4.4-1 より <InlineMath math="\displaystyle \oint_\gamma g\,dz = 0" /> である。一方、<InlineMath math="P_j" /> の級数を <InlineMath math="\gamma" /> 上で項別に積分すると（Proposition 4.1-3）、<InlineMath math="n \ge 2" /> の項は原始関数 <InlineMath math="(z - c_j)^{1-n}/(1 - n)" /> をもつので <InlineMath math="0" /> であり、<InlineMath math="n = 1" /> の項は <InlineMath math="\displaystyle a_{j,1}\oint_\gamma dz/(z - c_j) = 2\pi i\,n(\gamma, c_j)\,\mathrm{Res}(f; c_j)" /> である。以上を合わせると</p>
                <BlockMath math="\begin{aligned} \oint_\gamma f\,dz &= \oint_\gamma g\,dz + \sum_{j=1}^{k}\oint_\gamma P_j\,dz \\ &= 2\pi i\sum_{j=1}^{k} n(\gamma, c_j)\,\mathrm{Res}(f; c_j) \end{aligned}" />
                <p className="mt-2">を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                実際の計算では、積分路を円周にとることがほとんどです。その場合の形を述べておきます。
            </p>

            <ContentBox type="corollary" title="Corollary 7.2-1 (円周に対する留数定理)">
                <p><InlineMath math="f" /> が閉円板 <InlineMath math="\overline{D}(a, r)" /> を含む開集合 <InlineMath math="V" /> 上で、<InlineMath math="D(a, r)" /> 内の有限個の点 <InlineMath math="c_1, \ldots, c_k" /> を除いて正則ならば</p>
                <BlockMath math="\oint_{|z - a| = r} f(z)\,dz = 2\pi i\sum_{j=1}^{k}\mathrm{Res}(f; c_j)" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>§1.4 で述べたように、<InlineMath math="r' > r" /> で <InlineMath math="D(a, r') \subset V" /> となるものがある。<InlineMath math="D(a, r')" /> は凸なので単連結であり（Example 4.3-3）、Theorem 7.2-1 を <InlineMath math="U = D(a, r')" /> に適用できる。Proposition 4.4-2 より各 <InlineMath math="c_j" /> について回転数は <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理を使う手順は決まっています。まず特異点をすべて見つけ、次に積分路の内側にあるものを選び、それぞれの留数を求めて足し合わせます。外側の特異点は積分の値に影響しません。</p>

            <p>
                留数を求めれば、周回積分は掛け算と足し算だけで計算できます。
            </p>

            <ContentBox type="example" title="Example 7.2-1 (留数定理による計算)">
                <p><InlineMath math="\displaystyle \oint_{|z| = 3} (z + 1)/(z^2 - 1)\,dz" /> を求める。被積分関数の特異点は <InlineMath math="\pm 1" /> で、ともに円の内部にある。<InlineMath math="f = g/h" />、<InlineMath math="g = z + 1" />、<InlineMath math="h = z^2 - 1" /> とすると、<InlineMath math="1" /> では <InlineMath math="g(1) = 2 \neq 0" /> なので Proposition 7.1-1 より <InlineMath math="\mathrm{Res}(f; 1) = 2/h'(1) = 1" /> である。<InlineMath math="-1" /> では <InlineMath math="f(z) = 1/(z - 1)" />（<InlineMath math="z \neq -1" />）なので除去可能特異点であり、留数は <InlineMath math="0" /> である。よって積分は <InlineMath math="2\pi i(1 + 0) = 2\pi i" /> である。次に <InlineMath math="\displaystyle \oint_{|z| = 2} e^z/(z(z - 1)^2)\,dz" /> を求める。<InlineMath math="0" /> は単純極で <InlineMath math="\displaystyle \mathrm{Res} = \lim_{z \to 0} e^z/(z - 1)^2 = 1" />、<InlineMath math="1" /> は2位の極で <InlineMath math="\displaystyle \mathrm{Res} = \lim_{z \to 1}(e^z/z)' = \lim_{z \to 1} e^z(z - 1)/z^2 = 0" /> なので、積分は <InlineMath math="2\pi i" /> である。</p>

            </ContentBox>

            <Figure label="Figure 7.2-1" caption={<>留数定理による計算。円周 <InlineMath math="|z|=3" /> の内部に <InlineMath math="(z+1)/(z^2-1)" /> の特異点 <InlineMath math="\pm1" /> があり、円周 <InlineMath math="|z|=2" /> の内部に <InlineMath math="e^z/(z(z-1)^2)" /> の特異点 <InlineMath math="0" />、<InlineMath math="1" /> がある。</>}>
                <Fig7_2_1 />
            </Figure>

            <p>
                留数定理は、これまでに学んだ積分定理をすべて含んでいます。
            </p>

            <ContentBox type="remark" title="留数定理と既出の定理の関係">
                <p>特異点がない場合（<InlineMath math="S = \emptyset" />）、留数定理はコーシーの積分定理（Corollary 4.4-1）そのものです。<InlineMath math="f" /> が正則で <InlineMath math="c" /> が積分路の内部の点のとき、<InlineMath math="f(z)/(z - c)" /> の <InlineMath math="c" /> での留数は <InlineMath math="f(c)" /> なので、留数定理はコーシーの積分公式を与えます。同様に <InlineMath math="f(z)/(z - c)^{n+1}" /> の <InlineMath math="c" /> での留数は、Proposition 7.1-2 より <InlineMath math="f^{(n)}(c)/n!" /> なので、グルサの公式が得られます。留数定理は、これらの結果を「特異点ごとの寄与の和」という1つの形にまとめたものです。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">留数定理は、局所的な量である留数を集めると、大域的な量である周回積分が得られることを述べています。この視点を無限遠点にまで広げると、さらに便利な公式が現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">留数の和と無限遠点</h2>

            <p>
                特異点が多い場合、すべての留数を求めるのは大変です。外側の大きな円周上の積分は、無限遠点の側から計算することもできます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (留数の総和)">
                <p><InlineMath math="f" /> が <InlineMath math="\mathbb{C}" /> 上で有限個の点 <InlineMath math="c_1, \ldots, c_k" /> を除いて正則であるとし、<InlineMath math="\displaystyle R > \max_j |c_j|" /> とする。このとき</p>
                <BlockMath math="\begin{aligned} \oint_{|z| = R} f(z)\,dz &= 2\pi i\sum_{j=1}^{k}\mathrm{Res}(f; c_j) \\ &= 2\pi i\,\mathrm{Res}\left(\frac{1}{w^2}f\left(\frac{1}{w}\right); 0\right) \end{aligned}" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最初の等号は Corollary 7.2-1（<InlineMath math="V = \mathbb{C}" />）による。2つ目の等号を示す。<InlineMath math="z = Re^{it}" /> に <InlineMath math="w(t) = 1/z = R^{-1}e^{-it}" /> を対応させると、<InlineMath math="w" /> は円周 <InlineMath math="|w| = 1/R" /> を時計回りに1周する。<InlineMath math="z = 1/w" /> より <InlineMath math="z'(t) = -w'(t)/w(t)^2" /> なので</p>
                <BlockMath math="\begin{aligned} \oint_{|z| = R} f(z)\,dz &= \int_0^{2\pi} f\left(\frac{1}{w(t)}\right)\left(-\frac{w'(t)}{w(t)^2}\right)dt \\ &= \oint_{|w| = 1/R} \frac{1}{w^2}f\left(\frac{1}{w}\right)dw \end{aligned}" />
                <p className="mt-2">である。ここで最後の積分は正の向きの円周上の積分であり、時計回りを反時計回りに直したことで符号が変わった（Proposition 4.1-1 (3)）。<InlineMath math="\displaystyle R_0 = \max_j |c_j|" /> とすると、<InlineMath math="f(1/w)/w^2" /> は <InlineMath math="0 < |w| < 1/R_0" /> で正則であり、この集合は <InlineMath math="\overline{D}(0, 1/R)" /> から <InlineMath math="0" /> を除いたものを含む。Corollary 7.2-1 より右辺は <InlineMath math="2\pi i\,\mathrm{Res}(f(1/w)/w^2; 0)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、多くの特異点をもつ関数の積分が一度に計算できます。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (無限遠点の側からの計算)">
                <p><InlineMath math="\displaystyle \oint_{|z| = 3} z^7/(z^8 + 1)\,dz" /> を求める。被積分関数の特異点は <InlineMath math="z^8 = -1" /> の8個の根で、すべて単位円周上にあり、<InlineMath math="|z| = 3" /> の内部にある。8個の留数を求める代わりに Proposition 7.2-1 を用いる。</p>
                <BlockMath math="\frac{1}{w^2}f\left(\frac{1}{w}\right) = \frac{1}{w^2} \cdot \frac{w^{-7}}{w^{-8} + 1} = \frac{1}{w^2} \cdot \frac{w}{1 + w^8} = \frac{1}{w(1 + w^8)}" />
                <p className="mt-2">は <InlineMath math="w = 0" /> に単純極をもち、留数は <InlineMath math="\displaystyle \lim_{w \to 0} 1/(1 + w^8) = 1" /> である。よって積分は <InlineMath math="2\pi i" /> である。検算として、各根 <InlineMath math="c" /> での留数は Proposition 7.1-1 より <InlineMath math="c^7/(8c^7) = 1/8" /> であり、8個の和は <InlineMath math="1" /> となって一致する。</p>

            </ContentBox>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>留数定理：単連結領域内の閉曲線について <InlineMath math="\displaystyle \oint_\gamma f\,dz = 2\pi i\sum n(\gamma, c_j)\,\mathrm{Res}(f; c_j)" /> が成り立つ。</li>
                    <li>証明は、各特異点の主要部を引くと正則関数が残り、主要部の積分が回転数と留数の積になることによる。</li>
                    <li>円周 <InlineMath math="|z - a| = r" /> については、内部の特異点の留数の和の <InlineMath math="2\pi i" /> 倍である。</li>
                    <li>大きな円周上の積分は、<InlineMath math="\infty" /> の側から <InlineMath math="2\pi i\,\mathrm{Res}(f(1/w)/w^2; 0)" /> として計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
