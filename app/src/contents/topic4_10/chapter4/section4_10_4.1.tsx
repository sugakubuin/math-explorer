import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_3 } from '../figures/Figures';

export default function IntersectionNumberOfOrientedManifolds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面内の2本の曲線が交わる点の個数は、曲線を少し動かすと変わることがあります。しかし、向きを考慮して、交点に符号をつけて数えると、その合計は、曲線を連続的に動かしても変わりません。これが交差数です。本節では、向き付けられた多様体について、交差数を定義し、そのホモトピー不変性を、横断性定理（第1章）と、1次元多様体の分類から導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1次元多様体の分類</h2>

            <p className="leading-relaxed">交差数の不変性の証明では、写像の逆像として現れる1次元多様体の、境界点の個数を数えます。そのために、コンパクトな1次元多様体の分類が必要です。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (1次元多様体の分類)">
                <p>連結でコンパクトな、1次元の滑らかな多様体（境界をもってよい）は、円周 <InlineMath math="S^1" /> か、閉区間 <InlineMath math="[0, 1]" /> に、微分同相である。特に、境界点の個数は、<InlineMath math="0" /> または <InlineMath math="2" /> で、偶数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>連結な1次元多様体 <InlineMath math="C" /> に、リーマン計量をとり（Proposition 2.5-2）、各点の近傍の座標を、弧長パラメータにとり直す。このとき、座標変換は、符号を除いて恒等写像（平行移動か反転）になる。したがって、<InlineMath math="C" /> の各点を通る、弧長でパラメータ付けされた、極大な曲線がとれる。連結性により、<InlineMath math="C" /> は、この曲線の像である。弧長の全体が有限でコンパクトなら、曲線は閉じて <InlineMath math="S^1" />（境界なし）か、両端が境界点になって <InlineMath math="[0, \ell]" />（境界あり）となる。弧長が無限なら、コンパクト性に反する。詳細は、ミルナーの『微分トポロジー』の付録を参照されたい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆像が1次元多様体になる例を見ておきます。</p>

            <ContentBox type="example" title="Example 4.1-1 (逆像として現れる1次元多様体)">
                <p>閉円板 <InlineMath math="D^2" /> 上の関数 <InlineMath math="g(x, y) = x" /> を考える。<InlineMath math="0" /> は <InlineMath math="g" /> と <InlineMath math="g|_{\partial D^2}" /> の正則値で、逆像 <InlineMath math="g^{-1}(0) = \{(0, y) : |y| \le 1\}" /> は線分、すなわち <InlineMath math="[0, 1]" /> に微分同相である。その境界点は <InlineMath math="(0, \pm 1)" /> の2個で、<InlineMath math="\partial D^2" /> 上にある。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交差数の定義</h2>

            <p className="leading-relaxed">以下、<InlineMath math="X" /> は、<InlineMath math="k" /> 次元の、向き付けられたコンパクトな多様体（境界なし）、<InlineMath math="Y" /> は、<InlineMath math="n" /> 次元の向き付けられた多様体、<InlineMath math="Z \subset Y" /> は、<InlineMath math="n - k" /> 次元の、向き付けられた閉部分多様体（閉集合）とします。次元の和は <InlineMath math="n" /> です。写像 <InlineMath math="f : X \to Y" /> が <InlineMath math="Z" /> に横断的ならば、逆像 <InlineMath math="f^{-1}(Z)" /> は、次元 <InlineMath math="k + (n - k) - n = 0" /> のコンパクトな部分多様体で、有限集合です（Theorem 1.3-1）。各交点に、符号を定めます。</p>

            <ContentBox type="definition" title="Definition 4.1-1 (交点の符号)">
                <p><InlineMath math="f \pitchfork Z" /> とし、<InlineMath math="x \in f^{-1}(Z)" />、<InlineMath math="y = f(x)" /> とする。横断性と次元の条件から、<InlineMath math="df_x" /> は単射で、次の直和分解が成り立つ。</p>
                <BlockMath math="T_yY = df_x(T_xX) \oplus T_yZ" />
                <p><InlineMath math="df_x(T_xX)" /> に、<InlineMath math="df_x" /> を通して <InlineMath math="T_xX" /> の向きを移して向きを与える。この向きと <InlineMath math="T_yZ" /> の向きを、この順に並べた基底が、<InlineMath math="T_yY" /> の向きと一致するとき、<InlineMath math="x" /> での<b>符号</b>を <InlineMath math="\varepsilon(x) = +1" /> とし、そうでないとき <InlineMath math="\varepsilon(x) = -1" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (円周と直線の符号)">
                <p><InlineMath math="Y = \mathbb{R}^2" /> を標準の向き、<InlineMath math="X = S^1" /> を反時計回りの向き、<InlineMath math="Z = \{y = 0\}" /> を、右向きの向きとする。交点 <InlineMath math="(1, 0)" /> では、<InlineMath math="T X" /> は、基底 <InlineMath math="(0, 1)" /> をもち、<InlineMath math="TZ" /> は <InlineMath math="(1, 0)" /> をもつ。行列式 <InlineMath math="\det\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = -1" /> なので、<InlineMath math="\varepsilon = -1" /> である。交点 <InlineMath math="(-1, 0)" /> では、<InlineMath math="TX" /> の基底は <InlineMath math="(0, -1)" /> で、<InlineMath math="\det\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = 1" /> なので、<InlineMath math="\varepsilon = +1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">符号の総和を、交差数と定めます。</p>

            <ContentBox type="definition" title="Definition 4.1-2 (交差数)">
                <p><InlineMath math="f \pitchfork Z" /> のとき、次の整数を、<InlineMath math="f" /> と <InlineMath math="Z" /> の<b>交差数</b>（intersection number）といい、<InlineMath math="I(f, Z)" /> と書く。</p>
                <BlockMath math="I(f, Z) = \sum_{x \in f^{-1}(Z)} \varepsilon(x)" />
                <p><InlineMath math="X" /> が <InlineMath math="Y" /> の部分多様体で、<InlineMath math="f" /> が包含写像のとき、<InlineMath math="I(f, Z)" /> を <InlineMath math="I(X, Z)" /> と書き、<InlineMath math="X" /> と <InlineMath math="Z" /> の交差数という（<InlineMath math="X \pitchfork Z" /> のとき）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-3 (トーラス上の2つの円周)">
                <p>トーラス <InlineMath math="T^2 = S^1 \times S^1" /> に、積の向きを入れる。<InlineMath math="a = S^1 \times \{1\}" />、<InlineMath math="b = \{1\} \times S^1" /> は、点 <InlineMath math="(1, 1)" /> でのみ交わり、そこで <InlineMath math="Ta = \mathbb{R} e_1" />、<InlineMath math="Tb = \mathbb{R} e_2" /> で、基底 <InlineMath math="(e_1, e_2)" /> は、積の向きと一致する。したがって、<InlineMath math="I(a, b) = +1" /> である。また、<InlineMath math="a' = S^1 \times \{-1\}" /> は <InlineMath math="b" /> と <InlineMath math="(1, -1)" /> で交わり、<InlineMath math="I(a', b) = +1" /> であるが、<InlineMath math="a" /> と <InlineMath math="a'" /> は交わらないので、<InlineMath math="I(a, a') = 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>トーラス上の 2 つの円周の交わり。</>}>
                <Fig4_1_3 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモトピー不変性</h2>

            <p className="leading-relaxed">交差数の最も重要な性質は、写像を連続的に動かしても値が変わらないことです。まず、境界をもつ多様体への拡張についての主張を示します。証明では、境界の近傍で既に横断的な写像を、そこを動かさずに、全体で横断的に摂動できることを使います。</p>

            <ContentBox type="lemma" title="Lemma 4.1-1 (相対的な横断性)">
                <p><InlineMath math="W" /> を、コンパクトな多様体（境界をもってよい）、<InlineMath math="g : W \to Y" /> を滑らかな写像、<InlineMath math="Z \subset Y" /> を閉部分多様体とし、<InlineMath math="g" /> が、<InlineMath math="\partial W" /> の近傍で <InlineMath math="Z" /> に横断的で、<InlineMath math="g|_{\partial W}" /> も <InlineMath math="Z" /> に横断的であるとする。このとき、<InlineMath math="g" /> を任意に小さく動かして、<InlineMath math="\partial W" /> の近傍では <InlineMath math="g" /> に一致し、<InlineMath math="W" /> 全体で <InlineMath math="Z" /> に横断的なものにできる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>横断性は、コンパクト集合上で開条件なので、<InlineMath math="\partial W" /> の近傍 <InlineMath math="U" /> で <InlineMath math="g \pitchfork Z" /> が成り立つ。<InlineMath math="\beta : W \to [0, 1]" /> を、<InlineMath math="W \setminus U'" />（<InlineMath math="U'" /> は <InlineMath math="\partial W" /> のより小さい近傍）で <InlineMath math="1" />、<InlineMath math="\partial W" /> の近傍で <InlineMath math="0" /> となる滑らかな関数とする。Theorem 1.4-2 の証明で使った、有限個のコンパクトな台をもつベクトル場に、<InlineMath math="\beta" /> を掛けたものを使って、<InlineMath math="G(w, s) = \phi^{s}(g(w))" /> の形の族を作る。<InlineMath math="\{\beta = 1\}" /> 上では、<InlineMath math="G" /> は <InlineMath math="s" /> について沈めなので、Theorem 1.4-1 により、ほとんどすべての <InlineMath math="s" /> で、<InlineMath math="G(\cdot, s) \pitchfork Z" /> となる。<InlineMath math="s" /> を十分小さくとると、<InlineMath math="U \setminus \{\beta = 1\}" /> でも、横断性の開性により、条件が保たれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、境界での交差数が <InlineMath math="0" /> になることを示します。</p>

            <ContentBox type="lemma" title="Lemma 4.1-2 (境界での交差数)">
                <p><InlineMath math="W" /> を、<InlineMath math="k + 1" /> 次元の、向き付けられたコンパクトな多様体、<InlineMath math="g : W \to Y" /> を、<InlineMath math="g \pitchfork Z" /> かつ <InlineMath math="g|_{\partial W} \pitchfork Z" /> を満たす滑らかな写像とする。<InlineMath math="\partial W" /> に、誘導される向きを入れるとき、次が成り立つ。</p>
                <BlockMath math="I\bigl(g|_{\partial W},\ Z\bigr) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S = g^{-1}(Z)" /> は、<InlineMath math="W" /> の、コンパクトな1次元部分多様体で、<InlineMath math="\partial S = S \cap \partial W = (g|_{\partial W})^{-1}(Z)" /> である（Theorem 1.3-1）。<InlineMath math="s \in S" /> について、<InlineMath math="dg_s" /> は、<InlineMath math="T_sW / T_sS" /> から <InlineMath math="T_yY / T_yZ" /> への同型を導く。<InlineMath math="Y" /> と <InlineMath math="Z" /> の向きから、右辺の商空間に向きが定まるので、これを引き戻して、<InlineMath math="W" /> の向きと合わせると、<InlineMath math="T_sS" /> に向きが定まる。これにより、<InlineMath math="S" /> は、向き付けられた1次元多様体になる。</p>
                <p>Theorem 4.1-1 により、<InlineMath math="S" /> の各連結成分は、円周か、閉区間（弧）である。円周は境界点をもたない。弧には、境界点が2つあり、弧の向きに従って、一方は出口（弧が <InlineMath math="W" /> の外向きに出る点）、他方は入口である。境界点 <InlineMath math="s \in \partial S" /> での符号 <InlineMath math="\varepsilon(s)" /> を、Definition 4.1-1 から計算すると、<InlineMath math="\partial W" /> の誘導向き（外向き法線ベクトルが先頭）の定義により、<InlineMath math="s" /> が出口ならば <InlineMath math="\varepsilon(s) = c" />、入口ならば <InlineMath math="\varepsilon(s) = -c" /> となる。ここで、<InlineMath math="c = \pm 1" /> は、<InlineMath math="k, n" /> と向きの規約だけで決まる定数で、<InlineMath math="s" /> によらない。したがって、各弧の2つの端点の符号は、打ち消し合い、総和は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これを、<InlineMath math="W = X \times [0, 1]" /> に適用して、ホモトピー不変性を示します。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (交差数のホモトピー不変性)">
                <p><InlineMath math="f_0, f_1 : X \to Y" /> を、<InlineMath math="Z" /> に横断的な、滑らかな写像とする。<InlineMath math="f_0" /> と <InlineMath math="f_1" /> が、滑らかなホモトピーで結ばれるならば、次が成り立つ。</p>
                <BlockMath math="I(f_0, Z) = I(f_1, Z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>滑らかなホモトピー <InlineMath math="F : X \times [0, 1] \to Y" />（<InlineMath math="F(\cdot, 0) = f_0" />、<InlineMath math="F(\cdot, 1) = f_1" />）をとる。<InlineMath math="f_0, f_1 \pitchfork Z" /> と、横断性の開性により、<InlineMath math="F" /> は、<InlineMath math="X \times \{0, 1\}" /> の近傍で <InlineMath math="Z" /> に横断的であるとしてよい（必要なら、<InlineMath math="F" /> を、<InlineMath math="t" /> についてこの近傍で定数になるようにとり直す）。Lemma 4.1-1 により、境界の近傍を保ったまま <InlineMath math="F" /> を動かして、<InlineMath math="F \pitchfork Z" /> としてよい。</p>
                <p><InlineMath math="W = X \times [0, 1]" /> の向きを積の向きとすると、<InlineMath math="\partial W = X \times \{1\} \sqcup (-X) \times \{0\}" />（<InlineMath math="X \times \{0\}" /> には、逆の向きが入る）である。Lemma 4.1-2 より、次を得る。</p>
                <BlockMath math="0 = I(F|_{\partial W}, Z) = I(f_1, Z) - I(f_0, Z)" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">横断的でない写像についても、横断性定理で、交差数を定義できます。</p>

            <ContentBox type="definition" title="Definition 4.1-3 (一般の写像の交差数)">
                <p>滑らかな写像 <InlineMath math="f : X \to Y" /> に対し、<InlineMath math="f" /> に滑らかにホモトピックで、<InlineMath math="Z" /> に横断的な <InlineMath math="f'" /> をとり（Corollary 1.4-1）、次のように定める。</p>
                <BlockMath math="I(f, Z) = I(f', Z)" />
                <p>Theorem 4.1-2 により、この値は、<InlineMath math="f'" /> のとり方によらない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-4 (曲線が閉曲線で囲まれる場合)">
                <p>円周 <InlineMath math="S^1 \subset \mathbb{R}^2" /> と、<InlineMath math="x" /> 軸の交差数は、Example 4.1-2 から <InlineMath math="-1 + 1 = 0" /> である。包含写像 <InlineMath math="S^1 \to \mathbb{R}^2" /> は、<InlineMath math="H(x, t) = (1 - t)x + t(0, 1)" /> により、<InlineMath math="x" /> 軸と交わらない定値写像に、滑らかにホモトピックである。定値写像の交差数は <InlineMath math="0" /> なので、Theorem 4.1-2 から <InlineMath math="I(S^1, Z) = 0" /> を得る。これは、上の計算と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">交差数の、次の対称性は、符号の計算から従います。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (交差数の反対称性)">
                <p><InlineMath math="X, Z" /> を、<InlineMath math="Y" /> の、互いに横断的な、向き付けられたコンパクトな部分多様体とし、<InlineMath math="\dim X = k" />、<InlineMath math="\dim Z = n - k" /> とする。このとき、次が成り立つ。</p>
                <BlockMath math="I(X, Z) = (-1)^{k(n-k)}\, I(Z, X)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>交点 <InlineMath math="p" /> で、<InlineMath math="T_pX" /> の基底 <InlineMath math="(u_1, \dots, u_k)" /> と、<InlineMath math="T_pZ" /> の基底 <InlineMath math="(v_1, \dots, v_{n-k})" /> をとる。<InlineMath math="I(X, Z)" /> の <InlineMath math="p" /> での符号は、<InlineMath math="(u, v)" /> が <InlineMath math="T_pY" /> の向きに合うかで決まり、<InlineMath math="I(Z, X)" /> の符号は、<InlineMath math="(v, u)" /> で決まる。基底 <InlineMath math="(u, v)" /> を <InlineMath math="(v, u)" /> に並べ替えるには、<InlineMath math="k (n - k)" /> 回の隣接する入れ替えが必要なので、符号は <InlineMath math="(-1)^{k(n-k)}" /> 倍される。すべての交点で足し合わせて、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トーラスで、反対称性を確かめます。</p>

            <ContentBox type="example" title="Example 4.1-5 (トーラスの交差数の反対称性)">
                <p>Example 4.1-3 のトーラスでは、<InlineMath math="n = 2" />、<InlineMath math="k = 1" /> なので、<InlineMath math="I(b, a) = (-1)^{1 \cdot 1} I(a, b) = -1" /> である。実際、点 <InlineMath math="(1, 1)" /> で、基底の順序を入れ替えた <InlineMath math="(e_2, e_1)" /> は、積の向きと逆である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、交差数の意味と仮定を確認します。</p>

            <ContentBox type="remark" title="交差数の意味と条件">
                <p>交差数は、「2つの多様体が、どれだけ絡み合っているか」を、向きを込めて数えた整数です。ホモトピー不変なので、交差数が <InlineMath math="0" /> でなければ、片方の多様体を、どのように連続的に動かしても、もう片方との交点は消えません。この事実が、たとえば、トーラス上の2つの円周が、交点を避けられないことを示します。ただし、本節では、<InlineMath math="X" /> がコンパクトで、境界をもたないことと、<InlineMath math="Z" /> が閉集合であることを仮定しました。これは、<InlineMath math="f^{-1}(Z)" /> の有限性と、ホモトピーの途中の逆像のコンパクト性（Lemma 4.1-2）のために必要です。次節では、これを、ホモロジーの言葉で解釈します。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクトな1次元多様体は、円周か閉区間なので、境界点の個数は偶数であり、符号つきで数えると打ち消し合う。</li>
                    <li>横断的な <InlineMath math="f : X \to Y" /> と <InlineMath math="Z" /> に対し、交差数 <InlineMath math="I(f, Z)" /> は、交点の符号の総和であり、ホモトピー不変である。</li>
                    <li>一般の写像には、横断的なものに動かして、交差数を定義できる。<InlineMath math="I(X, Z) = (-1)^{k(n-k)} I(Z, X)" /> が成り立つ。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
