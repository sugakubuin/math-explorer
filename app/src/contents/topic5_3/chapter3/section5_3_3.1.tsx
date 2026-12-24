import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FunctionalDifferentiabilityPseudoGradient() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">方程式 <InlineMath math="-\Delta u = f(u)" /> のように、ある汎関数のオイラー＝ラグランジュ方程式になっているものは、その汎関数の臨界点を見つける問題に書き直せます。最小値は、直接法（5-2 偏微分方程式 の Theorem 5.3-1）で見つかりますが、解の多くは、最小点ではなく、峠や鞍点のような臨界点です。これらを見つけるために、汎関数の値を、勾配の方向に沿って下げる変形（勾配流）を使います。</p>

            <p className="leading-relaxed">この章では、そのための道具を整えます。この節では、バナッハ空間の汎関数を微分する言葉を、ガトー微分とフレシェ微分で整理します。そして、バナッハ空間には、勾配ベクトルを直接定義する手段がないので、その代わりになる擬勾配（ぎこうばい）ベクトル場を作ります。次の節で、この擬勾配ベクトル場の流れを使って、変形補題を証明します。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガトー微分と <InlineMath math="C^1" /> 級の汎関数</h2>

            <p className="leading-relaxed">汎関数 <InlineMath math="I: X \to \mathbb{R}" /> を、方向ごとに微分するところから始めます。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (ガトー微分)">
                <p><InlineMath math="X" /> をバナッハ空間、<InlineMath math="U \subset X" /> を開集合、<InlineMath math="I: U \to \mathbb{R}" /> とする。<InlineMath math="u \in U" /> と <InlineMath math="v \in X" /> に対し、次の極限が存在し、<InlineMath math="v" /> について有界な線形汎関数 <InlineMath math="I'(u) \in X^*" /> を与えるとき、<InlineMath math="I" /> は <InlineMath math="u" /> で<b>ガトー微分可能</b>であるといい、<InlineMath math="I'(u)" /> を<b>ガトー微分</b>という。</p>
                <BlockMath math="I'(u)v = \lim_{t \to 0}\frac{I(u + tv) - I(u)}{t}" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (四次の非線形項をもつ汎関数)">
                <p><InlineMath math="X = H_0^1(0, 1)" /> とし、次の汎関数を考える。</p>
                <BlockMath math="I[u] = \int_0^1\Bigl(\frac{1}{2}u'^2 - \frac{1}{4}u^4\Bigr)dx" />
                <p><InlineMath math="u \in H_0^1(0, 1)" /> は連続で、<InlineMath math="\|u\|_\infty \le \|u'\|_{L^2}" /> なので、<InlineMath math="I" /> は定義できる。<InlineMath math="\frac{d}{dt}\bigl|_{t = 0}I[u + tv]" /> を計算すると、ガトー微分は次のとおりである。</p>
                <BlockMath math="I'(u)v = \int_0^1\bigl(u'v' - u^3v\bigr)dx" />
                <p>これは <InlineMath math="v" /> について線形で、<InlineMath math="|I'(u)v| \le \bigl(\|u'\|_{L^2} + \|u\|_\infty^3\bigr)\|v'\|_{L^2}" /> なので有界である。<InlineMath math="I'(u) = 0" /> は、<InlineMath math="-u'' = u^3" />、<InlineMath math="u(0) = u(1) = 0" /> の弱解であることと同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">ガトー微分が存在するだけでは、<InlineMath math="I" /> は連続ですらないことがあります。しかし、導関数が連続なら、フレシェ微分可能になります。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (ガトー微分の連続性とフレシェ微分)">
                <p><InlineMath math="I: U \to \mathbb{R}" /> が、<InlineMath math="U" /> のすべての点でガトー微分可能で、<InlineMath math="u \mapsto I'(u)" /> が <InlineMath math="U" /> から <InlineMath math="X^*" /> へ（ノルムについて）連続ならば、<InlineMath math="I" /> は、Definition 1.3-1 の意味で <InlineMath math="C^1" /> 級で、フレシェ微分は <InlineMath math="I'(u)" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in U" /> とし、<InlineMath math="h" /> を、線分 <InlineMath math="\{u + th\}" /> が <InlineMath math="U" /> に含まれるほど小さく取る。<InlineMath math="\varphi(t) = I(u + th)" /> は、<InlineMath math="\varphi'(t) = I'(u + th)h" /> をもち、連続である。平均値の定理により、ある <InlineMath math="\theta \in (0, 1)" /> で、<InlineMath math="I(u + h) - I(u) = I'(u + \theta h)h" /> となる。したがって、次が成り立つ。</p>
                <BlockMath math="|I(u + h) - I(u) - I'(u)h| \le \|I'(u + \theta h) - I'(u)\|\,\|h\|" />
                <p><InlineMath math="I'" /> の連続性により、右辺は <InlineMath math="\|h\| \to 0" /> で <InlineMath math="o(\|h\|)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を、具体的な汎関数で確かめます。</p>

            <ContentBox type="example" title={<span>Example 3.1-2 (Example 3.1-1 の汎関数は <InlineMath math="C^1" /> 級)</span>}>
                <p><InlineMath math="u, w \in H_0^1(0, 1)" /> に対し、<InlineMath math="v \in H_0^1" /> について、<InlineMath math="|(I'(u) - I'(w))v| \le \bigl(\|u' - w'\|_{L^2} + \|u^3 - w^3\|_{L^2}\bigr)\|v'\|_{L^2}" /> である。<InlineMath math="|u^3 - w^3| \le 3\max\{\|u\|_\infty, \|w\|_\infty\}^2|u - w|" /> と <InlineMath math="\|u - w\|_{L^2} \le \|u' - w'\|_{L^2}" /> から、<InlineMath math="\|I'(u) - I'(w)\|_{X^*} \le \bigl(1 + 3M^2\bigr)\|u - w\|_{H_0^1}" />（<InlineMath math="M = \max\{\|u'\|_{L^2}, \|w'\|_{L^2}\}" />）を得る。<InlineMath math="I'" /> は連続なので、Proposition 3.1-1 により <InlineMath math="I \in C^1(H_0^1(0, 1), \mathbb{R})" /> である。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準位集合と臨界点集合</h2>

            <p className="leading-relaxed">汎関数の値の大きさで、空間を分けて調べます。これは、変形補題で、準位集合のトポロジーの変化を調べるための準備です。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (準位集合・臨界点集合)">
                <p><InlineMath math="I \in C^1(X, \mathbb{R})" /> とする。<InlineMath math="c \in \mathbb{R}" /> に対し、<b>準位集合</b>（劣準位集合）を <InlineMath math="I^c = \{u \in X : I(u) \le c\}" /> とする。<InlineMath math="I'(u) = 0" /> となる点 <InlineMath math="u" /> を<b>臨界点</b>、<InlineMath math="I(u)" /> を<b>臨界値</b>といい、<InlineMath math="K = \{u : I'(u) = 0\}" />、<InlineMath math="K_c = \{u \in K : I(u) = c\}" /> とおく。<InlineMath math="K_c = \emptyset" /> のとき、<InlineMath math="c" /> を<b>正則値</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (鞍点をもつ関数)">
                <p><InlineMath math="X = \mathbb{R}^2" />、<InlineMath math="I(x, y) = x^2 - y^2" /> とする。<InlineMath math="I' = (2x, -2y)" /> で、臨界点は原点だけ、臨界値は <InlineMath math="0" /> だけである。したがって、<InlineMath math="c \ne 0" /> は正則値で、<InlineMath math="K_0 = \{0\}" /> である。</p>
                <p>準位集合のトポロジーは、<InlineMath math="c = 0" /> をはさんで変わる。<InlineMath math="c < 0" /> では、<InlineMath math="I^c = \{x^2 \le y^2 + c\}" /> は、上下 2 つの連結成分からなる。<InlineMath math="c \ge 0" /> では、これらが <InlineMath math="c = 0" /> の鞍点でつながり、<InlineMath math="I^c" /> は連結になる。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="c" /> の近くに臨界点がなければ、準位集合 <InlineMath math="I^{c + \varepsilon}" /> を、<InlineMath math="I^{c - \varepsilon}" /> の中に、連続に変形できます。この事実が、次の節の変形補題です。そのためには、<InlineMath math="I" /> を減らす向きに流れるベクトル場が必要です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">擬勾配ベクトル場</h2>

            <p className="leading-relaxed">ヒルベルト空間では、<InlineMath math="I'(u)" /> を、リースの表現定理（4-1 関数解析 の Theorem 7.5-1）で、勾配ベクトル <InlineMath math="\nabla I(u)" /> と同一視できます。しかし、一般のバナッハ空間では、<InlineMath math="I'(u) \in X^*" /> はベクトルではなく、<InlineMath math="I" /> が最も増える方向を与える元がありません。代わりに、<InlineMath math="I" /> の減少に十分な、ベクトルの場を、次のように定めます。</p>

            <ContentBox type="definition" title="Definition 3.1-3 (擬勾配ベクトル場)">
                <p><InlineMath math="I \in C^1(X, \mathbb{R})" /> とし、<InlineMath math="\tilde{X} = \{u \in X : I'(u) \ne 0\}" /> とおく。局所リプシッツ連続な写像 <InlineMath math="V: \tilde{X} \to X" /> が、すべての <InlineMath math="u \in \tilde{X}" /> で次の 2 つを満たすとき、<InlineMath math="I" /> の<b>擬勾配ベクトル場</b>という。</p>
                <BlockMath math="\|V(u)\| \le 2\|I'(u)\|, \qquad \langle I'(u), V(u)\rangle \ge \|I'(u)\|^2" />
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-4 (ヒルベルト空間の勾配)">
                <p><InlineMath math="X" /> がヒルベルト空間で、<InlineMath math="\nabla I" /> が局所リプシッツ連続なら、<InlineMath math="V = \nabla I" /> が擬勾配ベクトル場である。実際、<InlineMath math="\|\nabla I(u)\| = \|I'(u)\|" />、<InlineMath math="\langle I'(u), \nabla I(u)\rangle = \|I'(u)\|^2" /> である。Example 3.1-3 では、<InlineMath math="V(x, y) = (2x, -2y)" /> で、<InlineMath math="\langle I', V\rangle = 4x^2 + 4y^2 = \|I'\|^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">一般のバナッハ空間でも、擬勾配ベクトル場は、局所的な作り方を、貼り合わせて得られます。貼り合わせには、1 の分割の代わりに、可算個の関数の和を使います。以下では、<InlineMath math="X" /> は可分であるとします。</p>

            <ContentBox type="lemma" title="Lemma 3.1-1 (擬勾配ベクトル場の存在)">
                <p><InlineMath math="X" /> を可分なバナッハ空間、<InlineMath math="I \in C^1(X, \mathbb{R})" /> とする。このとき、<InlineMath math="I" /> の擬勾配ベクトル場が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u_0 \in \tilde{X}" /> とする。<InlineMath math="\|w\| = 1" /> かつ <InlineMath math="\langle I'(u_0), w\rangle > \tfrac{2}{3}\|I'(u_0)\|" /> となる <InlineMath math="w" /> が存在する（<InlineMath math="\|I'(u_0)\|" /> の定義）。<InlineMath math="v_{u_0} = \tfrac{3}{2}\|I'(u_0)\|\,w" /> とおくと、<InlineMath math="\|v_{u_0}\| = \tfrac{3}{2}\|I'(u_0)\| < 2\|I'(u_0)\|" /> で、<InlineMath math="\langle I'(u_0), v_{u_0}\rangle > \|I'(u_0)\|^2" /> である。<InlineMath math="I'" /> の連続性により、<InlineMath math="u_0" /> の開近傍 <InlineMath math="N_{u_0} \subset \tilde{X}" /> で、<InlineMath math="u \in N_{u_0}" /> ならば、<InlineMath math="\|v_{u_0}\| < 2\|I'(u)\|" />、<InlineMath math="\langle I'(u), v_{u_0}\rangle > \|I'(u)\|^2" /> となるものが取れる。</p>
                <p><InlineMath math="\tilde{X}" /> は可分な距離空間の部分集合なので、第二可算で、リンデレーフ空間である（2-5 位相空間論 §2.6）。よって、開被覆 <InlineMath math="\{N_{u_0}\}" /> から、可算個 <InlineMath math="N_i = N_{u_i}" />（<InlineMath math="i = 1, 2, \dots" />）を選び、<InlineMath math="\tilde{X}" /> を覆える。<InlineMath math="v_i = v_{u_i}" /> とする。</p>
                <p><InlineMath math="\psi_i(u) = \min\{1, \operatorname{dist}(u, \tilde{X} \setminus N_i)\}" /> とおく（<InlineMath math="N_i = \tilde{X}" /> のときは <InlineMath math="\psi_i = 1" />）。<InlineMath math="\psi_i" /> は 1-リプシッツ連続で、<InlineMath math="\psi_i(u) > 0" /> と <InlineMath math="u \in N_i" /> は同値である。<InlineMath math="w_i = 2^{-i}\psi_i/(1 + \|v_i\|)" /> とおくと、<InlineMath math="w_i" /> は <InlineMath math="2^{-i}" />-リプシッツ連続で、<InlineMath math="\displaystyle \sum_iw_i" /> と <InlineMath math="\displaystyle \sum_iw_iv_i" /> は、全体でリプシッツ連続な関数に収束する。<InlineMath math="\displaystyle W = \sum_iw_i" /> は、<InlineMath math="\tilde{X}" /> の各点で正で、連続なので、各点の近傍で正の下限をもつ。</p>
                <p><InlineMath math="\displaystyle V(u) = \sum_iw_i(u)v_i/W(u)" /> とおくと、<InlineMath math="V" /> は局所リプシッツ連続である。<InlineMath math="V(u)" /> は、<InlineMath math="u \in N_i" /> となる <InlineMath math="v_i" /> の凸結合なので、<InlineMath math="N_i" /> の定義から、<InlineMath math="\displaystyle \|V(u)\| \le \sum_i\frac{w_i}{W}\|v_i\| < 2\|I'(u)\|" />、<InlineMath math="\langle I'(u), V(u)\rangle > \|I'(u)\|^2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">擬勾配ベクトル場の意味を、補足します。</p>

            <ContentBox type="remark" title="擬勾配と最急降下法">
                <p>擬勾配ベクトル場を、<InlineMath math="\|V(u)\| \le 2\|I'(u)\|" /> と、<InlineMath math="\langle I'(u), V(u)\rangle \ge \|I'(u)\|^2" /> の 2 つで定めるのは、<InlineMath math="V" /> に沿って動くとき、<InlineMath math="I" /> が <InlineMath math="\|I'\|^2" /> 以上の速さで減ることと、動く速さが <InlineMath math="\|I'\|" /> の定数倍に抑えられることを、同時に保証するためです。次の節では、この 2 つが、変形補題の証明で、<InlineMath math="I" /> の減少量と、点の移動量を評価するのに使われます。</p>
                <p>勾配流は、数値最適化の最急降下法の連続版でもあります。最急降下法の収束が、勾配の大きさの下限から保証されるのと同じように、ここでも、臨界点から離れた場所での勾配の下限が、(PS) 条件（5-2 偏微分方程式 の Definition 5.5-2）から得られます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、バナッハ空間の汎関数の微分と、準位集合を整理し、擬勾配ベクトル場を構成しました。次の節では、この場の流れを使って、準位集合を変形する補題を証明します。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>汎関数のガトー微分が、<InlineMath math="X^*" /> の元として連続ならば、<InlineMath math="I" /> は <InlineMath math="C^1" /> 級である（Definition 3.1-1、Proposition 3.1-1）。</li>
                    <li>準位集合 <InlineMath math="I^c" /> と臨界点集合 <InlineMath math="K_c" /> を定め、鞍点で、準位集合の連結性が変わる例を見た（Definition 3.1-2、Example 3.1-3）。</li>
                    <li><InlineMath math="I" /> を減らす、局所リプシッツな擬勾配ベクトル場が存在する（Definition 3.1-3、Lemma 3.1-1）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
