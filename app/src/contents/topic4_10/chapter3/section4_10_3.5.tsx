import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ApplicationsOfMorseTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">本節では、モース理論を、具体的な多様体に適用します。まず、臨界点がちょうど2つであるモース関数をもつ多様体が、球面に同相であることを示します。次に、射影空間上の明示的なモース関数から、実射影空間・複素射影空間の胞体分割を、微分トポロジーの立場から再現します。最後に、これらの方法が、ポアンカレ予想とどう関わるかを述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">臨界点が2つのモース関数</h2>

            <p className="leading-relaxed">球面の高さ関数は、臨界点を2つしかもちません。逆に、そのようなモース関数をもつ多様体は、球面に同相であることを、レーブの定理として示します。証明には、同相写像の円錐拡張を使います。</p>

            <ContentBox type="lemma" title="Lemma 3.5-1 (アレクサンダーのトリック)">
                <p><InlineMath math="h : S^{n-1} \to S^{n-1}" /> を同相写像とする。このとき、<InlineMath math="H(rx) = r\, h(x)" />（<InlineMath math="0 \le r \le 1" />、<InlineMath math="x \in S^{n-1}" />）で定まる <InlineMath math="H : D^n \to D^n" /> は、<InlineMath math="h" /> を拡張する同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H(0) = 0" /> と定める。<InlineMath math="H" /> は <InlineMath math="D^n \setminus \{0\}" /> 上で連続で、<InlineMath math="|H(y)| \le |y|" /> なので、原点でも連続である。逆写像は、<InlineMath math="h^{-1}" /> から同じ式で作れるので、<InlineMath math="H" /> は全単射で、逆写像も連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、レーブの定理を示します。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (レーブの定理)">
                <p><InlineMath math="M" /> を、<InlineMath math="n" /> 次元の、連結で境界のないコンパクトな多様体とする。<InlineMath math="M" /> 上に、臨界点がちょうど2つのモース関数が存在するならば、<InlineMath math="M" /> は <InlineMath math="S^n" /> に同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>モース関数 <InlineMath math="f" /> の臨界点は、最小点 <InlineMath math="p_{\min}" /> と最大点 <InlineMath math="p_{\max}" /> である（コンパクトなので最小値・最大値をとり、それらは臨界点である）。<InlineMath math="n \ge 1" /> のとき、<InlineMath math="p_{\min} \ne p_{\max}" /> で、指数は、それぞれ <InlineMath math="0" /> と <InlineMath math="n" /> である。最小値を <InlineMath math="m" />、最大値を <InlineMath math="m'" /> とする。</p>
                <p>十分小さい <InlineMath math="\varepsilon > 0" /> をとる。Theorem 3.3-2 により、<InlineMath math="M^{m+\varepsilon}" /> は、0ハンドル、すなわち閉円板 <InlineMath math="D^n" /> に微分同相である。同様に、<InlineMath math="-f" /> に Theorem 3.3-2 を適用すると、<InlineMath math="M_{m'-\varepsilon} = f^{-1}([m' - \varepsilon, m'])" /> も <InlineMath math="D^n" /> に微分同相である。<InlineMath math="[m + \varepsilon, m' - \varepsilon]" /> に臨界値がないので、Theorem 3.3-1 より、<InlineMath math="M^{m'-\varepsilon}" /> は <InlineMath math="M^{m+\varepsilon}" /> に微分同相で、<InlineMath math="D^n" /> である。</p>
                <p>したがって、<InlineMath math="M" /> は、2つの閉円板 <InlineMath math="D^n" /> を、境界 <InlineMath math="S^{n-1}" /> に沿って、微分同相写像 <InlineMath math="h : S^{n-1} \to S^{n-1}" /> で貼り合わせたものである。Lemma 3.5-1 により、<InlineMath math="h" /> は <InlineMath math="D^n" /> 上の同相写像 <InlineMath math="H" /> に拡張するので、貼り合わせた空間は、<InlineMath math="h = \mathrm{id}" /> で貼り合わせた <InlineMath math="D^n \cup_{\mathrm{id}} D^n = S^n" /> に同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、球面とトーラスの違いが読み取れます。</p>

            <ContentBox type="example" title="Example 3.5-1 (球面とトーラスの違い)">
                <p><InlineMath math="S^n" /> の高さ関数は、臨界点が2つのモース関数である（Example 3.1-1）。一方、トーラス <InlineMath math="T^2" /> には、臨界点が2つのモース関数は存在しない。実際、<InlineMath math="T^2" /> は、<InlineMath math="S^2" /> と同相でない（<InlineMath math="H_1(T^2) \ne 0" />）ので、Theorem 3.5-1 により、そのようなモース関数は存在し得ない。これは、Corollary 3.4-1 (1) の <InlineMath math="c_1 \ge b_1 = 2" /> からも従う。</p>
            </ContentBox>

            <p className="leading-relaxed">種数 <InlineMath math="g" /> の閉曲面にも、臨界点の個数が最小の（完全な）モース関数が存在します。</p>

            <ContentBox type="example" title="Example 3.5-2 (種数 g の曲面)">
                <p>種数 <InlineMath math="g" /> の向き付け可能な閉曲面 <InlineMath math="\Sigma_g" /> を、<InlineMath math="\mathbb{R}^3" /> 内に、<InlineMath math="g" /> 個の穴が横に並ぶように立てて置き、高さ関数 <InlineMath math="f = z" /> を考える。臨界点は、最下点（指数 <InlineMath math="0" />）、各穴の下側と上側の鞍点（指数 <InlineMath math="1" />、計 <InlineMath math="2g" /> 個）、最上点（指数 <InlineMath math="2" />）である。したがって、<InlineMath math="c = (1, 2g, 1)" /> で、<InlineMath math="\chi(\Sigma_g) = 1 - 2g + 1 = 2 - 2g" /> となる（Corollary 3.4-1 (3)）。ベッチ数は <InlineMath math="b = (1, 2g, 1)" /> であり、この関数は完全である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影空間の胞体分割</h2>

            <p className="leading-relaxed">射影空間では、対角行列のレイリー商が、モース関数になります。臨界点の指数を計算すると、胞体分割の次元が読み取れます。</p>

            <ContentBox type="proposition" title="Proposition 3.5-1 (射影空間のモース関数)">
                <p>(1) 実射影空間 <InlineMath math="\mathbb{R}P^n" /> 上の関数を、次で定める。</p>
                <BlockMath math="f([x_0 : \cdots : x_n]) = \frac{\sum_{j=0}^n j\, x_j^2}{\sum_{j=0}^n x_j^2}" />
                <p>このとき、<InlineMath math="f" /> はモース関数で、臨界点は <InlineMath math="e_j = [0 : \cdots : 1 : \cdots : 0]" />（<InlineMath math="j = 0, \dots, n" />）の <InlineMath math="n + 1" /> 個で、<InlineMath math="e_j" /> の指数は <InlineMath math="j" /> である。</p>
                <p>(2) 複素射影空間 <InlineMath math="\mathbb{C}P^n" /> 上の関数を、次で定める。</p>
                <BlockMath math="f([z_0 : \cdots : z_n]) = \frac{\sum_{j=0}^n j\, |z_j|^2}{\sum_{j=0}^n |z_j|^2}" />
                <p>このとき、<InlineMath math="f" /> はモース関数で、臨界点は <InlineMath math="e_j" />（<InlineMath math="j = 0, \dots, n" />）の <InlineMath math="n + 1" /> 個で、<InlineMath math="e_j" /> の指数は <InlineMath math="2j" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) を示す。(1) も同様である。<InlineMath math="A = \mathrm{diag}(0, 1, \dots, n)" /> とし、単位球面 <InlineMath math="S^{2n+1} \subset \mathbb{C}^{n+1}" /> 上で、<InlineMath math="\tilde{f}(z) = \langle Az, z \rangle = \sum j |z_j|^2" /> を考える。射影 <InlineMath math="\pi : S^{2n+1} \to \mathbb{C}P^n" /> は沈めで、<InlineMath math="f \circ \pi = \tilde{f}" /> なので、<InlineMath math="f" /> の臨界点は、<InlineMath math="\tilde{f}" /> の臨界点の像である。</p>
                <p><InlineMath math="\mathbb{C}^{n+1} = \mathbb{R}^{2n+2}" /> で、<InlineMath math="\langle Az, z \rangle" /> の勾配は <InlineMath math="2Az" /> であり、<InlineMath math="S^{2n+1}" /> の法方向は <InlineMath math="z" /> なので、<InlineMath math="\tilde{f}" /> が <InlineMath math="z" /> で臨界であることは、<InlineMath math="Az" /> が <InlineMath math="z" /> に平行であること、すなわち、<InlineMath math="z" /> が <InlineMath math="A" /> の固有ベクトルであることと同値である。<InlineMath math="A" /> の固有値は相異なるので、固有ベクトルは、座標ベクトルの定数倍に限られ、臨界点は <InlineMath math="e_j" /> の <InlineMath math="n + 1" /> 個である。</p>
                <p><InlineMath math="e_j" /> の近くで、座標 <InlineMath math="z_j = 1" /> の局所座標 <InlineMath math="w_k = z_k / z_j" />（<InlineMath math="k \ne j" />）をとると、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} f &= \frac{j + \sum_{k \ne j} k |w_k|^2}{1 + \sum_{k \ne j} |w_k|^2} \\ &= j + \sum_{k \ne j} (k - j) |w_k|^2 + O(|w|^4) \end{aligned}" />
                <p>したがって、ヘッシアンは、各複素座標 <InlineMath math="w_k" />（2つの実座標）について、<InlineMath math="k > j" /> では正定値、<InlineMath math="k < j" /> では負定値である。<InlineMath math="k < j" /> となる <InlineMath math="k" /> は <InlineMath math="j" /> 個なので、指数は <InlineMath math="2j" /> で、非退化である。(1) では、実座標だけを使い、指数は <InlineMath math="j" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も小さい複素射影空間で、この命題を確かめます。</p>

            <ContentBox type="example" title="Example 3.5-3 (CP^1 と球面)">
                <p><InlineMath math="n = 1" /> のとき、<InlineMath math="\mathbb{C}P^1" /> 上の <InlineMath math="f" /> は、<InlineMath math="e_0" />（指数 <InlineMath math="0" />）と <InlineMath math="e_1" />（指数 <InlineMath math="2" />）の、2つの臨界点をもつ。Theorem 3.5-1 により、<InlineMath math="\mathbb{C}P^1" /> は <InlineMath math="S^2" /> に同相である。</p>
            </ContentBox>

            <p className="leading-relaxed">Proposition 3.5-1 から、射影空間の胞体分割とベッチ数が得られます。</p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (射影空間のCW分解とベッチ数)">
                <p>(1) <InlineMath math="\mathbb{R}P^n" /> は、各次元 <InlineMath math="0, 1, \dots, n" /> に胞体を1つずつもつ CW 複体と、ホモトピー同値である。<InlineMath math="F = \mathbb{Z}/2" /> のとき、<InlineMath math="b_k(\mathbb{R}P^n) = 1" />（<InlineMath math="0 \le k \le n" />）である。</p>
                <p>(2) <InlineMath math="\mathbb{C}P^n" /> は、各次元 <InlineMath math="0, 2, 4, \dots, 2n" /> に胞体を1つずつもつ CW 複体と、ホモトピー同値である。任意の体係数で、<InlineMath math="b_{2k}(\mathbb{C}P^n) = 1" />（<InlineMath math="0 \le k \le n" />）、<InlineMath math="b_{2k+1} = 0" /> で、<InlineMath math="\chi(\mathbb{C}P^n) = n + 1" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>CW 複体の存在は、Proposition 3.5-1 と Corollary 3.3-1 による。(2) では、指数がすべて偶数なので、Corollary 3.4-2 により、<InlineMath math="b_k = c_k" /> となる。<InlineMath math="\chi" /> は、<InlineMath math="\displaystyle \sum_{k=0}^n (-1)^{2k} = n + 1" /> である。(1) の <InlineMath math="F = \mathbb{Z}/2" /> の場合は、モース不等式から <InlineMath math="b_k \le c_k = 1" /> である。<InlineMath math="\mathbb{R}P^n" /> の整係数ホモロジー群（4-9 代数的トポロジー の Theorem 5.4-1）に、ユニバーサル係数定理を適用すると、<InlineMath math="\mathbb{Z}/2" /> 係数で <InlineMath math="b_k = 1" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の複素射影空間で、ハンドル分解を見ます。</p>

            <ContentBox type="example" title="Example 3.5-4 (CP^2 のモース多項式)">
                <p><InlineMath math="n = 2" /> のとき、<InlineMath math="\mathbb{C}P^2" /> 上のモース関数は、指数 <InlineMath math="0, 2, 4" /> の3つの臨界点をもち、<InlineMath math="\mathcal{M}_f(t) = 1 + t^2 + t^4 = \mathcal{P}_{\mathbb{C}P^2}(t)" /> である。これは、<InlineMath math="\mathbb{C}P^2" /> が、4次元の円板（0ハンドル）に、2ハンドルと4ハンドルを、順に付けて得られることを示す。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ポアンカレ予想との関わりを述べます。</p>

            <ContentBox type="remark" title="ポアンカレ予想との関連">
                <p>ポアンカレ予想は、「単連結な閉じた3次元多様体は <InlineMath math="S^3" /> に同相か」という問題で、高次元の類似も考えられます。モース理論は、この問題に、次のように関わります。単連結な閉じた <InlineMath math="n" /> 次元多様体 <InlineMath math="M" /> がホモトピー球面（ホモロジー群が球面と等しい）のとき、モース関数の臨界点を、ハンドルの消去（キャンセレーション）で減らして、指数 <InlineMath math="0" /> と <InlineMath math="n" /> の2つだけにできれば、Theorem 3.5-1 により <InlineMath math="M \cong S^n" /> が従います。スメールは、<InlineMath math="n \ge 5" /> でこれが実行できることを示して、高次元ポアンカレ予想を解きました（第6章 §6.5）。次元が小さいと、ハンドルを動かす余地（ホイットニーのトリック、Lemma 2.2-1）が足りず、この方法は破綻します。4次元はフリードマンが、3次元はペレルマンが、まったく別の方法で解きました。なお、微分同相と同相は異なり、<InlineMath math="S^7" /> には、標準的でない微分構造（エキゾチック球面）が存在することが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>レーブの定理：臨界点がちょうど2つのモース関数をもつ連結な閉多様体は、球面に同相である。</li>
                    <li>射影空間上の、対角行列のレイリー商は、モース関数で、<InlineMath math="\mathbb{R}P^n" /> では指数 <InlineMath math="0, \dots, n" />、<InlineMath math="\mathbb{C}P^n" /> では指数 <InlineMath math="0, 2, \dots, 2n" /> の臨界点をもつ。</li>
                    <li>それにより、射影空間の胞体分割とベッチ数が、微分トポロジーの立場から再現される。ポアンカレ予想は、モース関数の臨界点を減らす問題として定式化される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
