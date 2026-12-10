import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DefinitionOfCobordism() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">2つの閉多様体が、ある多様体の境界として、同時に実現されるとき、2つは同境である、といいます。たとえば、円周は円板の境界で、2つの円周の非交和は、円筒の境界です。同境は、多様体を、境界を無視して分類する粗い同値関係ですが、モース理論やポントリャーギン＝サームの構成と結びつくと、ホモトピー群の計算にも役立ちます。本節では、同境の定義と、基本的な性質を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同境の定義</h2>

            <p className="leading-relaxed">以下、多様体は、滑らかなコンパクトな多様体とし、境界のない（閉じた）ものを単に閉多様体とよびます。向き付けられた場合も扱います。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (同境)">
                <p><InlineMath math="M_0, M_1" /> を、閉じた <InlineMath math="n" /> 次元多様体とする。コンパクトな <InlineMath math="n + 1" /> 次元多様体 <InlineMath math="W" /> で、次を満たすものが存在するとき、<InlineMath math="M_0" /> と <InlineMath math="M_1" /> は<b>同境</b>（cobordant）であるといい、<InlineMath math="W" /> を、<InlineMath math="M_0" /> から <InlineMath math="M_1" /> への<b>コボルディズム</b>（cobordism）という。</p>
                <BlockMath math="\partial W = M_0 \sqcup M_1" />
                <p><InlineMath math="M_0, M_1, W" /> が向き付けられている場合は、境界の向きについて <InlineMath math="\partial W = (-M_0) \sqcup M_1" />（<InlineMath math="-M_0" /> は <InlineMath math="M_0" /> の逆向き）が成り立つとき、<b>向き付けられた同境</b>という。<InlineMath math="M_0 = \emptyset" /> のとき、<InlineMath math="M_1" /> は <b>零同境</b>（null-cobordant）であるという。すなわち、<InlineMath math="M_1" /> が、コンパクトな多様体の境界である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (低次元の同境)">
                <p>(1) 円周 <InlineMath math="S^1" /> は、円板 <InlineMath math="D^2" /> の境界なので、零同境である。</p>
                <p>(2) 任意の閉多様体 <InlineMath math="M" /> は、円筒 <InlineMath math="M \times [0, 1]" /> により、<InlineMath math="M" /> 自身と同境である。</p>
                <p>(3) 点の集合 <InlineMath math="\{p, q\}" />（向きの付いた2点）は、区間 <InlineMath math="[0, 1]" /> の境界で、<InlineMath math="\partial [0, 1] = \{0\}^- \sqcup \{1\}^+" /> と向きづけられる。したがって、向きの異なる2点は、向き付けられた意味で零同境である。</p>
            </ContentBox>

            <p className="leading-relaxed">同境が同値関係であるためには、2つのコボルディズムを、境界で貼り合わせて、再び滑らかな多様体を作る必要があります。そのための道具が、カラー近傍です。</p>

            <ContentBox type="lemma" title="Lemma 6.1-1 (カラー近傍)">
                <p><InlineMath math="W" /> を、コンパクトな多様体とする。境界 <InlineMath math="\partial W" /> の近傍 <InlineMath math="N" /> と、微分同相 <InlineMath math="N \cong \partial W \times [0, 1)" /> で、<InlineMath math="\partial W" /> を <InlineMath math="\partial W \times \{0\}" /> に写すものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="\partial W" /> の各点で内向きのベクトル場 <InlineMath math="X" /> を、局所的に内向きのものを、1の分割で貼り合わせて作る（内向きの条件は、凸な条件なので、貼り合わせても保たれる）。<InlineMath math="X" /> の流れ <InlineMath math="\phi_t" /> を使って、<InlineMath math="(x, t) \mapsto \phi_t(x)" /> が、<InlineMath math="\partial W \times [0, \delta) \to W" /> の、微分同相な埋め込みになることを、逆関数定理とコンパクト性で示す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">カラー近傍の例を見ておきます。</p>

            <ContentBox type="example" title="Example 6.1-2 (円板のカラー)">
                <p><InlineMath math="W = D^n" /> では、<InlineMath math="(x, t) \mapsto (1 - t) x" />（<InlineMath math="x \in S^{n-1}" />、<InlineMath math="0 \le t < 1" />）が、カラー近傍を与える。これは、内向きの動径方向のベクトル場の流れである。</p>
            </ContentBox>

            <p className="leading-relaxed">カラー近傍を使うと、コボルディズムを貼り合わせられます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (同境は同値関係)">
                <p>閉じた <InlineMath math="n" /> 次元多様体の間の同境は、同値関係である。向き付けられた同境も、同様である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>反射律は、円筒 <InlineMath math="M \times [0, 1]" /> による（Example 6.1-1 (2)）。対称律は、<InlineMath math="W" /> の境界の成分 <InlineMath math="M_0, M_1" /> を入れ替えて見ればよい（向き付けられた場合は、<InlineMath math="W" /> の向きを逆にする）。</p>
                <p>推移律を示す。<InlineMath math="W_1" /> を <InlineMath math="M_0" /> から <InlineMath math="M_1" /> へのコボルディズム、<InlineMath math="W_2" /> を <InlineMath math="M_1" /> から <InlineMath math="M_2" /> へのコボルディズムとする。Lemma 6.1-1 により、<InlineMath math="M_1" /> の、<InlineMath math="W_1" /> の中と <InlineMath math="W_2" /> の中にそれぞれカラーをとり、<InlineMath math="W = W_1 \cup_{M_1} W_2" /> を、カラーを使った滑らかな構造で貼り合わせる。<InlineMath math="W" /> は、<InlineMath math="\partial W = M_0 \sqcup M_2" /> をもつコンパクトな多様体である。向きについても、<InlineMath math="M_1" /> での向きが逆になるので、貼り合わせた向きが整合する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">モース理論と手術</h2>

            <p className="leading-relaxed">コボルディズムは、モース関数で、ハンドルに分解されます。臨界点が1つだけの場合は、手術とよばれる操作に対応します。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (手術)">
                <p><InlineMath math="M" /> を、閉じた <InlineMath math="n" /> 次元多様体とし、<InlineMath math="p + q = n - 1" />（<InlineMath math="p, q \ge 0" />）、<InlineMath math="\varphi : S^p \times D^{q+1} \to M" /> を埋め込みとする。次の閉多様体 <InlineMath math="M'" /> を、<InlineMath math="\varphi" /> に関する<b>手術</b>（surgery）の結果という。</p>
                <BlockMath math="M' = \bigl( M \setminus \varphi(S^p \times \mathrm{int}\, D^{q+1}) \bigr) \cup_{\varphi|} \bigl( D^{p+1} \times S^q \bigr)" />
                <p>ここで、<InlineMath math="S^p \times S^q = \partial (D^{p+1} \times S^q) = \partial (S^p \times D^{q+1})" /> に沿って貼り合わせる。</p>
            </ContentBox>

            <p className="leading-relaxed">手術の最も簡単な例を見ます。</p>

            <ContentBox type="example" title="Example 6.1-3 (円周の手術)">
                <p><InlineMath math="M = S^1" />（<InlineMath math="n = 1" />）、<InlineMath math="p = 0, q = 0" />、<InlineMath math="\varphi : S^0 \times D^1 \to S^1" /> を、2つの互いに素な弧 <InlineMath math="C, D" /> への埋め込みとする。手術では、<InlineMath math="S^1" /> から <InlineMath math="C, D" /> の内部を除き、<InlineMath math="D^1 \times S^0" />（2本の線分）を貼る。各線分は、<InlineMath math="C" /> の端点と <InlineMath math="D" /> の端点を結ぶ。<InlineMath math="\varphi" /> が、2つの弧を同じ向きに対応させるか、逆向きに対応させるかによって、結果は、1つの円周 <InlineMath math="S^1" /> か、2つの円周 <InlineMath math="S^1 \sqcup S^1" /> になる。後者は、円周を2か所で切って、2本の弦で繋ぎ直す操作である。</p>
            </ContentBox>

            <p className="leading-relaxed">手術の結果は、元の多様体と同境です。実際、モース理論の、1つの臨界点を通過するコボルディズムが、手術に対応します。</p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (手術と初等コボルディズム)">
                <p><InlineMath math="W" /> を、<InlineMath math="M_0" /> から <InlineMath math="M_1" /> へのコボルディズムとし、<InlineMath math="f : W \to [0, 1]" /> を、<InlineMath math="f^{-1}(0) = M_0" />、<InlineMath math="f^{-1}(1) = M_1" /> で、ちょうど1つの、指数 <InlineMath math="\lambda" /> の非退化臨界点をもつモース関数とする。このとき、<InlineMath math="M_1" /> は、<InlineMath math="M_0" /> に、<InlineMath math="p = \lambda - 1" />、<InlineMath math="q = n - \lambda" /> の手術を施した結果である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-2 (1) により、<InlineMath math="W" /> は、<InlineMath math="M_0 \times [0, 1]" /> に <InlineMath math="\lambda" /> ハンドル <InlineMath math="D^\lambda \times D^{n+1-\lambda}" /> を、<InlineMath math="S^{\lambda-1} \times D^{n+1-\lambda} \to M_0 \times \{1\}" /> に沿って接着して得られる。<InlineMath math="p = \lambda - 1" />、<InlineMath math="q = n - \lambda" /> とおくと、<InlineMath math="n + 1 - \lambda = q + 1" /> で、<InlineMath math="\varphi : S^p \times D^{q+1} \to M_0" /> と書ける。新しい境界 <InlineMath math="M_1" /> は、<InlineMath math="M_0" /> から <InlineMath math="\varphi(S^p \times \mathrm{int}\, D^{q+1})" /> を除き、ハンドルの残りの境界 <InlineMath math="D^\lambda \times S^{n-\lambda} = D^{p+1} \times S^q" /> を貼ったもので、これは、手術の結果にほかならない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">トーラスに手術を施します。</p>

            <ContentBox type="example" title="Example 6.1-4 (トーラスの穴を埋める手術)">
                <p><InlineMath math="M = T^2" /> の、1本の標準的な円周の近傍 <InlineMath math="\varphi : S^1 \times D^1 \to T^2" /> を使い、<InlineMath math="p = 1" />、<InlineMath math="q = 0" /> の手術をする。<InlineMath math="T^2" /> から環状領域 <InlineMath math="S^1 \times D^1" /> を除き、<InlineMath math="D^2 \times S^0" />（2枚の円板）を貼ると、<InlineMath math="S^2" /> が得られる（円筒を2つの円板で閉じる）。この手術は、指数 <InlineMath math="\lambda = p + 1 = 2" /> のハンドルの付加に当たり、トーラスと球面が同境であることを示す。</p>
            </ContentBox>

            <p className="leading-relaxed">同境は、位相不変量の制約を与えます。たとえば、零同境な偶数次元の閉多様体のオイラー標数は、偶数です。</p>


            <ContentBox type="proposition" title="Proposition 6.1-3 (零同境とオイラー標数)">
                <p><InlineMath math="M" /> を、偶数次元 <InlineMath math="n" /> の、向き付けられた閉多様体とする。<InlineMath math="M" /> が、向き付けられたコンパクトな多様体 <InlineMath math="W" /> の境界ならば、<InlineMath math="\chi(M)" /> は偶数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W" /> の、<InlineMath math="\partial W = M" /> に沿った2つのコピーを、境界で貼り合わせた閉多様体 <InlineMath math="D(W) = W \cup_M \overline{W}" /> を考える（Lemma 6.1-1 により、滑らかに貼り合わせられる。<InlineMath math="\overline{W}" /> は逆の向きの <InlineMath math="W" />）。<InlineMath math="D(W)" /> は、向き付けられた <InlineMath math="n + 1" /> 次元の閉多様体で、<InlineMath math="n + 1" /> は奇数なので、Corollary 4.4-1 (1) により、<InlineMath math="\chi(D(W)) = 0" /> である。</p>
                <p>一方、マイヤー＝ビートリス完全系列（4-9 代数的トポロジー）から、オイラー標数は、<InlineMath math="\chi(D(W)) = 2 \chi(W) - \chi(M)" /> を満たす（<InlineMath math="W" /> は、<InlineMath math="D(W)" /> が閉多様体で、Corollary 3.3-1 により有限 CW 複体とホモトピー同値なので、ホモロジーは有限生成である）。したがって、<InlineMath math="\chi(M) = 2 \chi(W)" /> は偶数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を、複素射影平面に適用します。</p>

            <ContentBox type="example" title="Example 6.1-5 (複素射影平面は零同境でない)">
                <p><InlineMath math="\mathbb{C}P^2" /> は、4次元の向き付けられた閉多様体で、<InlineMath math="\chi(\mathbb{C}P^2) = 3" /> は奇数である（Corollary 3.5-1）。Proposition 6.1-3 により、<InlineMath math="\mathbb{C}P^2" /> は、向き付けられた意味で零同境でない。一方、<InlineMath math="S^2" /> は <InlineMath math="\chi = 2" /> で、<InlineMath math="D^3" /> の境界である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、同境の意味を確認します。</p>

            <ContentBox type="remark" title="同境の意味と制約">
                <p>同境は、多様体を、「境界で切り取って取り替えられる」ものとみなす、緩い同値関係です。そのため、微分同相類やホモトピー型を忘れて、残る不変量だけが見えます。Proposition 6.1-3 のように、零同境であることの障害が、位相的な量（オイラー標数など）で与えられます。次節では、同境類の集合が、非交和を演算として群になることを示し、さらに、ポントリャーギン＝サームの構成（§6.3）で、ホモトピー群と結びつけます。なお、Lemma 6.1-1 の証明は概略のみを与えました。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>閉多様体 <InlineMath math="M_0, M_1" /> が同境であるとは、<InlineMath math="\partial W = M_0 \sqcup M_1" /> をもつコンパクトな多様体 <InlineMath math="W" /> が存在することで、同値関係である（カラー近傍による貼り合わせ）。</li>
                    <li>モース関数で、コボルディズムはハンドルに分解され、臨界点を1つ通過することが、手術に対応する。</li>
                    <li>零同境な偶数次元の、向き付けられた閉多様体のオイラー標数は偶数で、<InlineMath math="\mathbb{C}P^2" /> は零同境でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
