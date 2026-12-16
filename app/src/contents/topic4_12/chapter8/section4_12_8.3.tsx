import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig8_3_1 } from '../figures/Figures';

export default function HilbertFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">次元を測る第 3 の方法があります。次数付きの環では、各次数の成分の大きさを数えられます。<InlineMath math="d" /> 変数の多項式環では、この数は次数の <InlineMath math="d - 1" /> 次式のように増えます。つまり、数の増え方が次元を表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルト関数</h2>

            <p className="leading-relaxed">次数付き環とは、<InlineMath math="\displaystyle S = \bigoplus_{n \geq 0} S_n" /> で <InlineMath math="S_m S_n \subset S_{m+n}" /> となる環です。次数付き加群も同様に定めます。各次数の成分の長さを並べた関数を考えます。</p>

            <ContentBox type="definition" title="Definition 8.3-1 (ヒルベルト関数)">
                <p><InlineMath math="S_0" /> がアルティン環で <InlineMath math="S" /> が <InlineMath math="S_0" /> 上有限生成、<InlineMath math="M" /> が有限生成次数付き <InlineMath math="S" /> 加群のとき、<InlineMath math="n \mapsto \ell (M_n)" /> を<b>ヒルベルト関数</b>、<InlineMath math="\displaystyle P_M(t) = \sum_{n \geq 0} \ell (M_n) t^n" /> を<b>ポアンカレ級数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (多項式環のヒルベルト関数)">
                <p><InlineMath math="S = k[x_1, \ldots, x_s]" /> では、<InlineMath math="\ell (S_n) = \binom{n + s - 1}{s - 1}" /> で、次が成り立つ。</p>
                <BlockMath math="P_S(t) = \frac{1}{(1 - t)^s}" />
            </ContentBox>

            <p className="leading-relaxed">この関数は、母関数の形にまとめると有理関数になります。次の定理は、この形が一般に成り立つことを示します。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (ヒルベルト＝セール)">
                <p><InlineMath math="S" /> が <InlineMath math="S_0" /> 上、次数 <InlineMath math="1" /> の <InlineMath math="s" /> 個の元で生成されるとき、<InlineMath math="P_M(t) = g(t)/(1 - t)^s" /> となる整数係数の多項式 <InlineMath math="g" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s" /> に関する帰納法を使う。<InlineMath math="s = 0" /> なら <InlineMath math="M_n = 0" />（<InlineMath math="n" /> 大）で、<InlineMath math="P_M" /> は多項式である。一般に <InlineMath math="x = x_s" /> を掛ける写像の次の完全列を考える。</p>
                <BlockMath math="0 \to K_n \to M_n \to M_{n+1} \to L_{n+1} \to 0" />
                <p className="mt-2"><InlineMath math="K" /> と <InlineMath math="L = M/xM" /> は <InlineMath math="x" /> で消えるので、生成元が <InlineMath math="s - 1" /> 個の環の加群である。長さの加法性（Theorem 1.3-3）を足し合わせ、<InlineMath math="L_0 = M_0" /> を使うと、<InlineMath math="(1 - t) P_M = P_L - t P_K" /> となる。帰納法の仮定を使えばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この有理関数の極の位数を使って、増え方を測ります。次数が大きいところでは、関数は多項式に一致します。</p>

            <ContentBox type="corollary" title="Corollary 8.3-1 (ヒルベルト多項式)">
                <p><InlineMath math="P_M(t)" /> の <InlineMath math="t = 1" /> での極の位数を <InlineMath math="d" /> とすると、十分大きい <InlineMath math="n" /> で <InlineMath math="\ell (M_n)" /> は <InlineMath math="d - 1" /> 次の多項式の値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="d = 0" /> なら <InlineMath math="P_M" /> は多項式で、大きい <InlineMath math="n" /> で <InlineMath math="\ell (M_n) = 0" /> である。<InlineMath math="d \geq 1" /> なら <InlineMath math="P_M = g(t)/(1 - t)^d" />（<InlineMath math="g(1) \neq 0" />）と書ける。<InlineMath math="\displaystyle g = \sum g_k t^k" /> とすると、<InlineMath math="\displaystyle \ell (M_n) = \sum g_k \binom{n - k + d - 1}{d - 1}" /> で、<InlineMath math="n^{d-1}" /> の係数は <InlineMath math="g(1)/(d-1)!" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヒルベルト＝サミュエル関数</h2>

            <p className="leading-relaxed">局所環には次数がありません。しかし、極大イデアル系の冪の間の差を次数の成分とみなすと、次数付き環が作れます。</p>

            <ContentBox type="definition" title="Definition 8.3-2 (ヒルベルト＝サミュエル関数)">
                <p><InlineMath math="(A, \mathfrak{m})" /> をネーター局所環、<InlineMath math="\mathfrak{q}" /> を <InlineMath math="\sqrt{\mathfrak{q}} = \mathfrak{m}" /> となるイデアルとする。<InlineMath math="\displaystyle \mathrm{gr}_{\mathfrak{q}} A = \bigoplus_n \mathfrak{q}^n/\mathfrak{q}^{n+1}" /> を<b>随伴次数環</b>、<InlineMath math="\chi_{\mathfrak{q}}(n) = \ell (A/\mathfrak{q}^n)" /> を<b>ヒルベルト＝サミュエル関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-2 (正則な場合の関数)">
                <p><InlineMath math="A = k[x_1, \ldots, x_d]_{(x_1, \ldots, x_d)}" />、<InlineMath math="\mathfrak{q} = \mathfrak{m}" /> では、<InlineMath math="\mathrm{gr} A = k[x_1, \ldots, x_d]" /> で、次が成り立つ。</p>
                <BlockMath math="\chi_{\mathfrak{m}}(n) = \binom{n + d - 1}{d}" />
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\mathrm{gr}_{\mathfrak{q}} A" /> は、<InlineMath math="\mathfrak{q}" /> の <InlineMath math="s" /> 個の生成元が次数 <InlineMath math="1" /> の生成元となる次数付き環です。ここで得られる多項式の次数は、<InlineMath math="\mathfrak{q}" /> の選び方によりません。</p>

            <ContentBox type="proposition" title="Proposition 8.3-1 (次数の不変性)">
                <p><InlineMath math="\mathfrak{q}" /> が <InlineMath math="s" /> 個の元で生成されるとき、十分大きい <InlineMath math="n" /> で <InlineMath math="\chi_{\mathfrak{q}}(n)" /> は次数 <InlineMath math="s" /> 以下の多項式である。その次数は <InlineMath math="\mathfrak{q}" /> の選び方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\chi_{\mathfrak{q}}(n+1) - \chi_{\mathfrak{q}}(n) = \ell (\mathfrak{q}^n/\mathfrak{q}^{n+1})" /> は、Corollary 8.3-1 により次数 <InlineMath math="s - 1" /> 以下の多項式なので、<InlineMath math="\chi_{\mathfrak{q}}" /> は次数 <InlineMath math="s" /> 以下である。<InlineMath math="\mathfrak{m}^r \subset \mathfrak{q} \subset \mathfrak{m}" /> より <InlineMath math="\chi_{\mathfrak{m}}(n) \leq \chi_{\mathfrak{q}}(n) \leq \chi_{\mathfrak{m}}(r n)" /> なので、次数は等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この次数を <InlineMath math="d(A)" /> と書きます。次の定理は、<InlineMath math="d(A)" /> が次元に一致することを示します。鎖の長さ、生成元の個数、増え方という 3 つの量が一致するのです。</p>

            <ContentBox type="theorem" title="Theorem 8.3-2 (次元定理)">
                <p>ネーター局所環 <InlineMath math="(A, \mathfrak{m})" /> について、次が成り立つ。</p>
                <BlockMath math="\dim A = d(A)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>パラメータ系で生成される <InlineMath math="\mathfrak{q}" /> に Proposition 8.3-1 を使うと <InlineMath math="d(A) \leq \dim A" /> である。</p>
                <p className="mt-2"><InlineMath math="\dim A \leq d(A)" /> を <InlineMath math="d(A)" /> の帰納法で示す。<InlineMath math="d(A) = 0" /> なら <InlineMath math="\ell (A/\mathfrak{m}^n)" /> が一定なので、<InlineMath math="\mathfrak{m}^n = \mathfrak{m}^{n+1}" /> となり、中山の補題により <InlineMath math="\mathfrak{m}^n = 0" /> で <InlineMath math="\dim A = 0" /> である。</p>
                <p className="mt-2">鎖 <InlineMath math="\mathfrak{p}_0 \subsetneq \cdots \subsetneq \mathfrak{p}_r" />（<InlineMath math="r \geq 1" />）に対し、<InlineMath math="B = A/\mathfrak{p}_0" />、<InlineMath math="0 \neq x \in \mathfrak{p}_1/\mathfrak{p}_0" /> とする。Theorem 7.4-1 により、ある <InlineMath math="c" /> で <InlineMath math="x B \cap \mathfrak{m}^n \subset x \mathfrak{m}^{n-c}" /> なので、次が成り立つ。</p>
                <BlockMath math="\chi_{B/x}(n) \leq \chi_{B}(n) - \chi_{B}(n - c)" />
                <p className="mt-2">右辺の次数は <InlineMath math="d(B)" /> 未満で、<InlineMath math="d(B) \leq d(A)" /> である。帰納法により <InlineMath math="r - 1 \leq \dim B/x B \leq d(B/x B) \leq d(A) - 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次元定理により、次元は増え方から計算できます。多項式の最高次の係数には、点の重なり具合の情報も含まれます。</p>

            <ContentBox type="example" title="Example 8.3-3 (平面曲線の次元と重複度)">
                <p><InlineMath math="A = (k[x, y]/(f))_{(x, y)}" /> で、<InlineMath math="f" /> の最低次の項が <InlineMath math="e" /> 次（<InlineMath math="e \geq 1" />）のとき、<InlineMath math="n \geq e" /> で次が成り立つ。</p>
                <BlockMath math="\chi_{\mathfrak{m}}(n) = e n - \frac{e (e - 1)}{2}" />
                <p className="mt-2">次数は <InlineMath math="1" /> なので <InlineMath math="\dim A = 1" /> である。<InlineMath math="e" /> は原点の重複度である。</p>
            </ContentBox>

            <Figure label="Figure 8.3-1" caption={<><InlineMath math="f = y^2 - x^3" />（<InlineMath math="e = 2" />）、<InlineMath math="n = 5" /> の場合の <InlineMath math="A/\mathfrak{m}^n" /> の基底</>}>
                <Fig8_3_1 />
            </Figure>

            <p className="leading-relaxed">多項式環の次元は、この理論でも確かめられます。最高次の係数がもつ意味を補足します。</p>

            <ContentBox type="remark" title="重複度">
                <p><InlineMath math="d" /> 次の項の係数に <InlineMath math="d!" /> を掛けた整数を重複度といいます。非特異な点の重複度は <InlineMath math="1" /> です。尖点 <InlineMath math="y^2 = x^3" /> の重複度は <InlineMath math="2" /> です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、ヒルベルト関数を使って次元を特徴づけました。次の節では、次元と生成元の個数が一致する、特によい局所環を調べます。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>次数付き加群のポアンカレ級数は、分母が <InlineMath math="1 - t" /> の冪の有理関数である。</li>
                    <li>ヒルベルト＝サミュエル関数は、大きい <InlineMath math="n" /> で多項式になる。</li>
                    <li>ネーター局所環では、その多項式の次数がクルル次元に一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
