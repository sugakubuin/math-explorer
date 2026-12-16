import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HCobordismTheoremAndHigherPoincare() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2つの閉多様体が、ホモトピー同値なコボルディズムで結ばれているとき、2つは微分同相か、という問題があります。スメールのh同境定理は、次元が十分大きく、単連結ならば、答えは「はい」であることを示しました。この定理から、5次元以上のポアンカレ予想が従います。本節では、h同境の定義を述べ、スメールの定理の主張と証明の筋道を説明し、高次元ポアンカレ予想を導きます。なお、h同境定理の証明は、本書の範囲を超えるため、概略にとどめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">h同境定理</h2>

            <p className="leading-relaxed">コボルディズムのうち、両端の境界が、全体とホモトピー同値であるものを、h同境といいます。</p>

            <ContentBox type="definition" title="Definition 6.5-1 (h同境)">
                <p><InlineMath math="W" /> を、<InlineMath math="M_0" /> から <InlineMath math="M_1" /> への、<InlineMath math="n + 1" /> 次元のコボルディズム（Definition 6.1-1）とする。包含写像 <InlineMath math="M_0 \to W" /> と <InlineMath math="M_1 \to W" /> が、どちらもホモトピー同値であるとき、<InlineMath math="W" /> を<b>h同境</b>（h-cobordism）という。</p>
            </ContentBox>

            <p className="leading-relaxed">最も簡単なh同境を確認します。</p>

            <ContentBox type="example" title="Example 6.5-1 (自明なh同境)">
                <p>円筒 <InlineMath math="W = M \times [0, 1]" /> は、<InlineMath math="M" /> から <InlineMath math="M" /> へのh同境である。包含写像 <InlineMath math="M \to M \times \{0\}" /> と <InlineMath math="M \to M \times \{1\}" /> は、ホモトピー同値（<InlineMath math="M \times [0, 1]" /> は <InlineMath math="M" /> に変形レトラクトする）である。</p>
            </ContentBox>

            <p className="leading-relaxed">h同境では、相対ホモロジーが消えます。これは、次の定理の仮定として使われます。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (h同境のホモロジー)">
                <p><InlineMath math="W" /> が、<InlineMath math="M_0" /> から <InlineMath math="M_1" /> へのh同境で、<InlineMath math="M_0" /> が単連結ならば、<InlineMath math="W" /> も単連結である。また、すべての <InlineMath math="k" /> について、次が成り立つ。</p>
                <BlockMath math="H_k(W, M_0) = 0, \qquad H_k(W, M_1) = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M_0 \to W" /> がホモトピー同値なので、<InlineMath math="\pi_1(W) \cong \pi_1(M_0) = 0" /> である。対 <InlineMath math="(W, M_0)" /> の長完全系列（4-9 代数的トポロジー の Theorem 3.4-1）で、<InlineMath math="H_k(M_0) \to H_k(W)" /> が同型（4-9 代数的トポロジー の Theorem 3.2-2）なので、<InlineMath math="H_k(W, M_0)" /> は、前後の項が消える完全系列の中にあり、<InlineMath math="0" /> である。<InlineMath math="M_1" /> についても同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単連結性が仮定に入っている理由を見ておきます。</p>

            <ContentBox type="example" title="Example 6.5-2 (単連結でないh同境の例)">
                <p>円周 <InlineMath math="M = S^1" /> の円筒 <InlineMath math="S^1 \times [0, 1]" /> は、h同境だが、<InlineMath math="\pi_1 = \mathbb{Z}" /> で、単連結ではない。このため、Theorem 6.5-1 の仮定を満たさない（ただしこの場合、結論は成り立つ）。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、h同境定理です。ここでは、証明の筋道を述べます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-1 (スメールのh同境定理)">
                <p><InlineMath math="W" /> を、<InlineMath math="M_0" /> から <InlineMath math="M_1" /> への、<InlineMath math="n + 1" /> 次元の、コンパクトな、向き付けられたコボルディズムとし、<InlineMath math="W, M_0, M_1" /> は単連結で、すべての <InlineMath math="k" /> について <InlineMath math="H_k(W, M_0) = 0" />、かつ <InlineMath math="n \ge 5" /> であるとする。このとき、<InlineMath math="W" /> は、円筒 <InlineMath math="M_0 \times [0, 1]" /> に微分同相である。特に、<InlineMath math="M_0" /> と <InlineMath math="M_1" /> は微分同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>Proposition 3.3-1 と Theorem 3.3-2 により、<InlineMath math="W" /> 上に、<InlineMath math="W" /> を <InlineMath math="M_0 \times [0, 1]" /> からハンドルの接着で組み立てるモース関数 <InlineMath math="f : W \to [0, 1]" /> をとる。手順は、次のとおりである。</p>
                <p>(1) ハンドルの並べ替え：指数の小さいハンドルが先に接着されるようにモース関数を取り替える（臨界点の位置の入れ替えと、接着球面の一般の位置、Theorem 1.4-2）。(2) 指数 <InlineMath math="0" /> と <InlineMath math="1" /> のハンドルの除去：<InlineMath math="H_0(W, M_0) = 0" /> と単連結性から、0ハンドルは1ハンドルと打ち消し合い、残る1ハンドルは、2ハンドルで打ち消せる（1ハンドルの、二重点を除く議論には、<InlineMath math="n \ge 5" /> を使う）。同様に、<InlineMath math="-f" /> を使って、指数 <InlineMath math="n + 1, n" /> のハンドルを除去する。(3) 中間次元のハンドルの打ち消し：残った指数 <InlineMath math="\lambda" /> と <InlineMath math="\lambda + 1" /> のハンドルの対で、<InlineMath math="\lambda" /> ハンドルの接着球面（<InlineMath math="\lambda - 1" /> 次元）と、<InlineMath math="(\lambda + 1)" /> ハンドルの帯球面（<InlineMath math="n - \lambda" /> 次元）が、1点で横断的に交わるとき、2つのハンドルは打ち消せる。<InlineMath math="H_*(W, M_0) = 0" /> から、ハンドルのチェイン複体は、境界写像が同型になるので、交点の符号つきの個数を <InlineMath math="1" /> にできる。(4) 余分な交点（符号が逆の2点の対）を、ホイットニーのトリック（Lemma 2.2-1）で消す。ここで、ホイットニーの円板を埋め込める余地（<InlineMath math="n + 1 \ge 6" />）と、単連結性が必要になる。(5) すべてのハンドルが消えると、<InlineMath math="W" /> は <InlineMath math="M_0 \times [0, 1]" /> に微分同相になる（モース関数が臨界点をもたないので、Theorem 3.3-1）。</p>
                <p>各段階の詳細は、ミルナーの『h-コボルディズム定理講義』を参照されたい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ハンドルの打ち消しを、最も簡単な場合で見ます。</p>

            <ContentBox type="example" title="Example 6.5-3 (ハンドルの打ち消し)">
                <p>1次元の円周 <InlineMath math="S^1" /> に、1ハンドル（1個目）と、2ハンドル（2個目）を接着した2次元のコボルディズムを考える。1ハンドルの帯球面（0次元、2点）が、2ハンドルの接着球面（1次元、円周）と、ちょうど1点で交わるとき、2つのハンドルは、互いに打ち消し合い、結果は円筒 <InlineMath math="S^1 \times [0, 1]" /> と微分同相である。これは、Theorem 6.5-1 の手順 (3) の最も簡単な場合である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">高次元ポアンカレ予想</h2>

            <p className="leading-relaxed">h同境定理から、ホモトピー球面が球面に同相であることが、高次元で従います。</p>

            <ContentBox type="corollary" title="Corollary 6.5-1 (高次元ポアンカレ予想)">
                <p><InlineMath math="n \ge 6" /> とする。<InlineMath math="M" /> を、<InlineMath math="n" /> 次元の、向き付けられた閉多様体で、<InlineMath math="S^n" /> とホモトピー同値なものとする。このとき、<InlineMath math="M" /> は <InlineMath math="S^n" /> に同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="M" /> の中に、互いに素な閉円板 <InlineMath math="D_0, D_1" /> をとり、<InlineMath math="W = M \setminus (\mathrm{int}\, D_0 \sqcup \mathrm{int}\, D_1)" /> とおく。<InlineMath math="W" /> は、<InlineMath math="S_0 = \partial D_0" /> から <InlineMath math="S_1 = \partial D_1" /> への、<InlineMath math="n" /> 次元のコボルディズムで、<InlineMath math="S_0, S_1 \cong S^{n-1}" /> である。</p>
                <p>Theorem 6.5-1 の仮定を確かめる。単連結性：<InlineMath math="M" /> の単連結性から、<InlineMath math="W" /> の任意のループは、<InlineMath math="M" /> の中の滑らかな円板（Theorem 2.4-1）でつぶせて、この円板の像は、測度ゼロなので（Lemma 1.2-3、<InlineMath math="2 < n" />）、2つの円板の内部の点を避けられる。したがって、<InlineMath math="W" /> は単連結である。ホモロジー：<InlineMath math="M" /> がホモトピー球面であることと、切除（4-9 代数的トポロジー の Theorem 3.5-1）から、<InlineMath math="H_k(W)" /> が <InlineMath math="H_k(S^{n-1})" /> に同型で、<InlineMath math="H_{n-1}(W)" /> は <InlineMath math="[S_0]" /> で生成されることがわかり、<InlineMath math="H_k(W, S_0) = 0" /> を得る（詳細は略）。</p>
                <p>Theorem 6.5-1 を、<InlineMath math="n - 1 \ge 5" /> について適用して、<InlineMath math="W \cong S^{n-1} \times [0, 1]" /> を得る。したがって、<InlineMath math="M = D_0 \cup W \cup D_1" /> は、2つの円板を、<InlineMath math="S^{n-1}" /> の微分同相 <InlineMath math="h" /> で貼り合わせたものである。Lemma 3.5-1 により、<InlineMath math="h" /> は同相写像 <InlineMath math="D^n \to D^n" /> に拡張するので、<InlineMath math="M \cong D^n \cup_{\mathrm{id}} D^n = S^n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">結論が同相にとどまる理由を述べます。</p>

            <ContentBox type="example" title="Example 6.5-4 (結論が微分同相でない理由)">
                <p>Corollary 6.5-1 の結論は同相で、微分同相ではない。実際、貼り合わせの写像 <InlineMath math="h : S^{n-1} \to S^{n-1}" /> が、恒等写像とアイソトピックでないとき、<InlineMath math="D^n \cup_h D^n" /> は、同相だが、標準的な <InlineMath math="S^n" /> と微分同相でないことがある（エキゾチック球面）。ミルナーは、<InlineMath math="S^7" /> でこのような例を構成した。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ポアンカレ予想の各次元の状況をまとめます。</p>

            <ContentBox type="remark" title="ポアンカレ予想の各次元">
                <p>ポアンカレ予想は、次元ごとに、まったく異なる方法で解かれました。<InlineMath math="n \ge 5" /> は、スメールが、h同境定理（1960年）で証明しました（Corollary 6.5-1 の <InlineMath math="n = 5" /> には、追加の議論が要ります）。<InlineMath math="n = 4" /> は、フリードマンが、位相的な意味で（1982年）、<InlineMath math="n = 3" /> は、ペレルマンが、リッチフロー（2003年）で証明しました。h同境定理は、<InlineMath math="n + 1 = 5" /> で、滑らかな意味では成り立たず（ドナルドソンの反例）、位相的な意味では成り立つ（フリードマン）、という性質も知られています。単連結でない場合は、ホワイトヘッド捩れ（ねじれ）という代数的な障害を考える必要があります（s同境定理）。本節の Theorem 6.5-1 の証明は概略のみです。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>h同境とは、両端の境界がホモトピー同値であるコボルディズムで、単連結な場合には、相対ホモロジーが消える。</li>
                    <li>h同境定理（スメール）：<InlineMath math="n \ge 5" /> で単連結なh同境は、円筒に微分同相である。証明は、ハンドルの打ち消しと、ホイットニーのトリックによる。</li>
                    <li>高次元ポアンカレ予想：<InlineMath math="n \ge 6" /> の、ホモトピー球面は、球面に同相である。微分同相とは限らない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
