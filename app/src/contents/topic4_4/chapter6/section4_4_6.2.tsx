import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PainleveEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">これまでの特殊関数は、線形の微分方程式の解でした。非線形の方程式の中にも、新しい特殊関数を定義するのにふさわしいものがあります。それがパンルヴェ方程式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">特殊関数を微分方程式の解として定義するには、解が1つの関数としてきちんと定まる必要があります。解が初期条件によって複雑な分岐をもつようでは、名前を付けて性質を調べることが難しくなります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">パンルヴェ性</h2>
            <p className="leading-relaxed">線形方程式の解の特異点は、係数の特異点だけです。非線形方程式では、特異点の位置が初期条件によって変わります。</p>

            <ContentBox type="definition" title="Definition 6.2-1 (動く特異点とパンルヴェ性)">
                <p>解の特異点のうち、その位置が初期条件に依存するものを<b>動く特異点</b>という。常微分方程式のすべての解が、動く分岐点（解が一価でなくなる動く特異点）をもたないとき、その方程式は<b>パンルヴェ性</b>をもつという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (極と分岐点)">
                <p><InlineMath math="y' = y^2" /> の解 <InlineMath math="y = -1/(x-c)" /> の特異点は動く極なので、パンルヴェ性をもつ。<InlineMath math="y' = 1/(2y)" /> の解 <InlineMath math="y = \sqrt{x-c}" /> は動く分岐点 <InlineMath math="x = c" /> をもつので、パンルヴェ性をもたない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">6つの方程式</h2>
            <p className="leading-relaxed">パンルヴェとガンビエは、2階の方程式のうちこの性質をもつものを分類しました。</p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (パンルヴェ＝ガンビエの分類)">
                <p><InlineMath math="y'' = R(x,y,y')" />（<InlineMath math="R" /> は <InlineMath math="y, y'" /> の有理式で、<InlineMath math="x" /> について正則）の形でパンルヴェ性をもつ方程式は、適当な変換により50の標準形のいずれかになる。それらは、線形方程式、楕円関数、求積などで解けるものを除くと、次の定義の6つの方程式に帰着する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。まず方程式の変数をパラメータで拡大縮小し、パラメータについての展開の各項が分岐点をもたないという必要条件を調べる（パンルヴェの <InlineMath math="\alpha" /> 法）。これで標準形の候補が絞られる。次に各候補について、解けるものと6つの方程式に帰着するものに分ける。6つの方程式が実際にパンルヴェ性をもつことは、後にモノドロミー保存変形などの方法で厳密に証明された。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">6つの方程式を書き下します。</p>

            <ContentBox type="definition" title="Definition 6.2-2 (パンルヴェ方程式)">
                <p><InlineMath math="\alpha, \beta, \gamma, \delta" /> を定数とする。次の6つを<b>パンルヴェ方程式</b> <InlineMath math="P_{\mathrm{I}}" /> から <InlineMath math="P_{\mathrm{VI}}" /> という。解を<b>パンルヴェ超越関数</b>という。</p>
                <BlockMath math="\begin{aligned} P_{\mathrm{I}}:\; y'' &= 6y^2 + x \\ P_{\mathrm{II}}:\; y'' &= 2y^3 + xy + \alpha \\ P_{\mathrm{III}}:\; y'' &= \frac{y'^2}{y} - \frac{y'}{x} + \frac{\alpha y^2+\beta}{x} \\ &\quad + \gamma y^3 + \frac{\delta}{y} \\ P_{\mathrm{IV}}:\; y'' &= \frac{y'^2}{2y} + \frac32y^3 + 4xy^2 \\ &\quad + 2(x^2-\alpha)y + \frac{\beta}{y} \end{aligned}" />
                <BlockMath math="\begin{aligned} P_{\mathrm{V}}:\; y'' &= \left(\frac{1}{2y} + \frac{1}{y-1}\right)y'^2 - \frac{y'}{x} \\ &\quad + \frac{(y-1)^2}{x^2} \left(\alpha y + \frac{\beta}{y}\right) \\ &\quad + \frac{\gamma y}{x} + \frac{\delta y(y+1)}{y-1} \end{aligned}" />
                <BlockMath math="\begin{aligned} P_{\mathrm{VI}}:\; y'' &= \frac12\left(\frac1y + \frac1{y-1} + \frac1{y-x}\right)y'^2 \\ &\quad - \left(\frac1x + \frac1{x-1} + \frac1{y-x}\right)y' \\ &\quad + \frac{y(y-1)(y-x)}{x^2(x-1)^2} \Bigl(\alpha + \frac{\beta x}{y^2} \\ &\quad + \frac{\gamma(x-1)}{(y-1)^2} + \frac{\delta x(x-1)}{(y-x)^2}\Bigr) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-2 (楕円関数との関係)">
                <p><InlineMath math="P_{\mathrm{I}}" /> の右辺の <InlineMath math="x" /> を定数 <InlineMath math="c" /> に置き換えた <InlineMath math="y'' = 6y^2 + c" /> は、両辺に <InlineMath math="y'" /> を掛けて積分すると次の1階の方程式になる（<InlineMath math="d" /> は定数）。</p>
                <BlockMath math="(y')^2 = 4y^3 + 2c\,y + d" />
                <p>その解は、3次式の平方根の逆数の積分（楕円積分）の逆関数である。この逆関数は楕円関数と呼ばれ、楕円関数論で扱う。<InlineMath math="P_{\mathrm{I}}" /> は、定数項を独立変数 <InlineMath math="x" /> にした形といえる。</p>
            </ContentBox>
            <p className="leading-relaxed">最初の2つの方程式では、解の特異点は極だけです。</p>

            <ContentBox type="theorem" title="Theorem 6.2-2 (解の有理型性)">
                <p><InlineMath math="P_{\mathrm{I}}" /> と <InlineMath math="P_{\mathrm{II}}" /> のすべての解は、複素平面全体の有理型関数に解析接続される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。解を任意の道に沿って接続するとき、障害になるのは解が発散する点である。極の近くでは <InlineMath math="1/y" /> に関する適当な変数を導入すると、方程式が正則な系に書き換えられる。さらに、エネルギーにあたる量の増大を有限の範囲で評価すると、特異点は極に限られることがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">分類の結果に残った方程式の多くは、すでに知られた関数で解けるものでした。解けない本質的に新しいものが6個あり、その解はパンルヴェ超越関数と呼ばれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">極の展開と特殊解</h2>
            <p className="leading-relaxed">極のまわりの形は、代入して確かめることができます。</p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (第1方程式の極)">
                <p>任意の定数 <InlineMath math="x_0" />、<InlineMath math="h" /> に対し、<InlineMath math="P_{\mathrm{I}}" /> は <InlineMath math="\tau = x - x_0" /> の次の形のローラン級数解（形式解）をもつ。</p>
                <BlockMath math="\begin{aligned} y &= \frac{1}{\tau^2} - \frac{x_0}{10}\,\tau^2 - \frac16\,\tau^3 \\ &\quad + h\,\tau^4 + \cdots \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle y = \tau^{-2} + \sum_{k\ge0}a_k\tau^k" /> を代入すると、<InlineMath math="a_k" /> は <InlineMath math="(k(k-1)-12)a_k = (\text{低次の係数の式})" /> という漸化式で定まる。低い次数から <InlineMath math="a_0 = a_1 = 0" />、<InlineMath math="a_2 = -x_0/10" />、<InlineMath math="a_3 = -1/6" /> となる。<InlineMath math="k = 4" /> では左辺の係数が <InlineMath math="0" /> で、右辺も <InlineMath math="0" /> になるので、<InlineMath math="a_4 = h" /> は任意である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">任意定数が <InlineMath math="x_0" /> と <InlineMath math="h" /> の2つあることは、2階方程式の一般解が極をもつことに対応します。</p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (第2方程式の特殊解)">
                <p>(1) リッカチ方程式 <InlineMath math="y' = y^2 + x/2" /> の解は、<InlineMath math="\alpha = 1/2" /> の <InlineMath math="P_{\mathrm{II}}" /> の解である。</p>
                <p>(2) <InlineMath math="y = -1/x" /> は <InlineMath math="\alpha = 1" /> の <InlineMath math="P_{\mathrm{II}}" /> の有理解である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 微分すると <InlineMath math="y'' = 2yy' + 1/2 = 2y^3 + xy + 1/2" /> となる。(2) <InlineMath math="y'' = -2/x^3" />、右辺は <InlineMath math="-2/x^3 - 1 + 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">このリッカチ方程式は、線形方程式に直して解けます。</p>

            <ContentBox type="example" title="Example 6.2-3 (エアリー関数による解)">
                <p><InlineMath math="y = -\varphi'/\varphi" /> とおくと、(1) のリッカチ方程式は線形方程式 <InlineMath math="\varphi'' + (x/2)\varphi = 0" /> になる。<InlineMath math="\varphi(x) = \mathrm{Ai}(-2^{-1/3}x)" /> はその解なので、<InlineMath math="P_{\mathrm{II}}" /> の解がエアリー関数で書ける。</p>
            </ContentBox>
            <p className="leading-relaxed">特別なパラメータでは、非線形の方程式の解の一部が、線形の方程式の解から作れます。ただし、それは例外的な解であり、一般の解はこれまでの特殊関数では表せません。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ランダム行列とパンルヴェ超越関数">
                <p>大きなエルミートランダム行列の最大固有値のゆらぎは、トレーシー＝ウィドム分布に従います。この分布は <InlineMath math="P_{\mathrm{II}}" /> の特定の解を使って表されます。また2次元イジング模型の相関関数には <InlineMath math="P_{\mathrm{III}}" /> が現れます。パンルヴェ超越関数は、現代の特殊関数として扱われています。</p>
            </ContentBox>
            <p className="leading-relaxed">パンルヴェ方程式は、非線形の世界の特殊関数を与えます。次節では、特殊関数の背後にある対称性と力学系の構造を紹介します。</p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>パンルヴェ性は、動く分岐点がないという条件である（Definition 6.2-1）。</li>
                    <li>2階の方程式から、6つのパンルヴェ方程式が現れる（Theorem 6.2-1、Definition 6.2-2）。</li>
                    <li>一般解は超越的だが、特別なパラメータでは有理解や線形方程式で書ける解がある（Proposition 6.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
