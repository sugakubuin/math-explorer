import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1, Fig3_4_2 } from '../figures/Figures';

export default function TopologicalClassification() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コンパクトリーマン面は、位相空間としてはどのような形をしているのでしょうか。答えは非常に簡潔で、穴の個数（種数）だけで決まります。本節ではその内容と、種数を計算する道具であるオイラー標数を説明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">複素構造をいったん忘れて、面の形だけに注目します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">向き付け可能性</h2>
            <p className="leading-relaxed">まず、リーマン面には自然な向きがあることを確認します。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (向き付け可能性)">
                <p>リーマン面は向き付け可能な曲面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標変換 <InlineMath math="h" /> を実2次元の写像と見ると、コーシー＝リーマンの方程式よりヤコビ行列式は</p>
                <BlockMath math="\det Dh = |h'|^2" />
                <p>である。<InlineMath math="h" /> は逆も正則だから <InlineMath math="h' \ne 0" /> で、行列式は常に正である。よってアトラス全体が同じ向きを定める。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、メビウスの帯を含む曲面やクラインの壺には、複素構造を入れることができません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">向きが定まることがわかったので、残るは穴の数を数える方法です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー標数</h2>
            <p className="leading-relaxed">曲面を三角形に分けて数える不変量を使います。<b>三角形分割</b>とは、曲面を有限個の曲がった三角形に分け、どの2つも辺か頂点を共有するか交わらないようにすることです。この数え方が意味をもつには、分割が存在することと、結果が分割によらないことが必要です。</p>

            <ContentBox type="proposition" title="Proposition 3.4-2 (三角形分割の存在)">
                <p>コンパクトリーマン面は三角形分割できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。曲面を有限個の座標円板で覆う。必要なら半径を少し調整して、境界の円周どうしが有限個の点または共通の弧でのみ交わるようにする。円周の全体は曲面上の有限グラフをなし、曲面を有限個の領域に分ける。各領域は座標円板の中にあって円板と同相になるので、内部の点と境界の頂点を結んで三角形に分けられる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、数えた結果が分割の選び方によらないことを述べます。</p>

            <ContentBox type="proposition" title="Proposition 3.4-3 (不変性)">
                <p>コンパクト曲面の三角形分割の頂点、辺、面の個数を <InlineMath math="V, E, F" /> とする。次の整数は分割の取り方によらず、同相な曲面では一致する。</p>
                <BlockMath math="V - E + F" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。頂点、辺、面が生成する自由アーベル群を <InlineMath math="C_0, C_1, C_2" /> とし、境界をとる準同型 <InlineMath math="C_2 \to C_1 \to C_0" /> を考える。商群 <InlineMath math="H_k" />（境界が <InlineMath math="0" /> の元を、境界として現れる元で割ったもの）の階数を <InlineMath math="b_k" /> とする。階数と退化次数の関係を各準同型に使うと</p>
                <BlockMath math="V - E + F = b_0 - b_1 + b_2" />
                <p>となる。<InlineMath math="H_k" /> はホモロジー群と呼ばれ、三角形分割によらない位相不変量であることがホモロジー論で示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この整数に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 3.4-1 (オイラー標数)">
                <p>三角形分割の頂点、辺、面の個数を <InlineMath math="V, E, F" /> とする。整数</p>
                <BlockMath math="\chi(X) = V - E + F" />
                <p>を <InlineMath math="X" /> の<b>オイラー標数（Euler characteristic）</b>という。Proposition 3.4-3 より、この値は位相不変量である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (球面とトーラス)">
                <p>球面を四面体の表面に分割すると <InlineMath math="V = 4" />、<InlineMath math="E = 6" />、<InlineMath math="F = 4" /> で <InlineMath math="\chi = 2" /> である。トーラスの正方形表示を <InlineMath math="3 \times 3" /> の小正方形に分け、各々を対角線で2分すると <InlineMath math="V = 9" />、<InlineMath math="E = 27" />、<InlineMath math="F = 18" /> で <InlineMath math="\chi = 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>球面とトーラスの分割。</>}>
                <Fig3_4_1 />
            </Figure>
            <p className="leading-relaxed">分割は自由に選べるので、計算しやすいものを使えば十分です。次に、この数を使って曲面の形を分類します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">種数による分類</h2>
            <p className="leading-relaxed">球面にハンドル（取っ手）を <InlineMath math="g" /> 個つけた曲面を <InlineMath math="\Sigma_g" /> と書きます。<InlineMath math="g \ge 1" /> の <InlineMath math="\Sigma_g" /> は、<InlineMath math="4g" /> 角形の辺を <InlineMath math="a_1 b_1 a_1^{-1} b_1^{-1} \cdots a_g b_g a_g^{-1} b_g^{-1}" /> の順に貼り合わせて得られます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (向き付け可能な閉曲面の分類)">
                <p>コンパクトで連結な向き付け可能曲面は、ある <InlineMath math="g \ge 0" /> の <InlineMath math="\Sigma_g" /> に同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。三角形分割をとり、三角形を辺に沿って順につなぐと、曲面は1つの多角形の辺を2本ずつ貼り合わせたものになる。向き付け可能性から、各辺の組は逆向きに現れる。次の操作は曲面の同相類を変えない。隣り合う <InlineMath math="a a^{-1}" /> を消すこと、すべての頂点が1点に貼られるように切り貼りすること、そして交差する辺の組 <InlineMath math="a \cdots b \cdots a^{-1} \cdots b^{-1}" /> を切り貼りして <InlineMath math="aba^{-1}b^{-1}" /> の形にまとめること。これを繰り返すと、辺の語は球面の形か上の標準形になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この <InlineMath math="g" /> には名前があります。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (種数)">
                <p>コンパクトリーマン面 <InlineMath math="X" /> が <InlineMath math="\Sigma_g" /> に同相であるとき、<InlineMath math="g" /> を <InlineMath math="X" /> の<b>種数（genus）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (低い種数)">
                <p><InlineMath math="\hat{\mathbb{C}}" /> の種数は <InlineMath math="0" />、複素トーラス <InlineMath math="\mathbb{C}/\Lambda" /> の種数は <InlineMath math="1" /> である。種数 <InlineMath math="2" /> の面は、2つ穴のドーナツの表面の形をしている。</p>
            </ContentBox>

            <Figure label="Figure 3.4-2" caption={<>種数 0、1、2 の曲面。</>}>
                <Fig3_4_2 />
            </Figure>
            <p className="leading-relaxed">種数が確かに位相不変量であること、そしてオイラー標数との関係を確かめます。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (種数とオイラー標数)">
                <p><InlineMath math="\Sigma_g" /> について</p>
                <BlockMath math="\chi(\Sigma_g) = 2 - 2g" />
                <p>が成り立つ。また <InlineMath math="g \ne h" /> ならば <InlineMath math="\Sigma_g" /> と <InlineMath math="\Sigma_h" /> は同相でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g = 0" /> は Example 3.4-1 である。<InlineMath math="g \ge 1" /> では <InlineMath math="4g" /> 角形の表示で、頂点はすべて1点に、辺は2本ずつ貼られて <InlineMath math="2g" /> 本に、面は1枚になる。この胞体分割を細分して三角形分割にしても <InlineMath math="V - E + F" /> は変わらないので、<InlineMath math="\chi = 1 - 2g + 1 = 2 - 2g" /> である。後半は、<InlineMath math="\pi_1(\Sigma_g)" /> の可換化が <InlineMath math="\mathbb{Z}^{2g}" /> であることから従う（3-13 位相幾何学 の Theorem 5.3-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">分割を1つ作れば、種数が <InlineMath math="g = 1 - \chi/2" /> と計算できます。次節では、写像の分岐の様子から種数を求める公式を示します。</p>

            <ContentBox type="example" title="Example 3.4-3 (八面体)">
                <p>八面体の表面は <InlineMath math="V = 6" />、<InlineMath math="E = 12" />、<InlineMath math="F = 8" /> より <InlineMath math="\chi = 2" /> で、<InlineMath math="g = 0" /> である。実際、球面に同相である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="位相と複素構造の違い">
                <p>種数 <InlineMath math="0" /> の面の複素構造は、リーマン球面のただ1つです。一方、種数 <InlineMath math="1" /> では格子の形 <InlineMath math="\tau = \omega_2/\omega_1" /> に応じて、互いに双正則でないトーラスが連続的に存在します。種数 <InlineMath math="g \ge 2" /> では、複素構造の自由度は複素 <InlineMath math="3g - 3" /> 次元であることをリーマンが見積もりました。この自由度を調べる理論がモジュライ理論です。なお、Theorem 3.4-1 の完全な証明は、4-10 微分トポロジー の Theorem 7.1-1（モース理論による証明）で与えられます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リーマン面は自然な向きをもつ（Proposition 3.4-1）。</li>
                    <li>コンパクト向き付け可能曲面は <InlineMath math="\Sigma_g" /> に分類される（Theorem 3.4-1）。</li>
                    <li>オイラー標数は <InlineMath math="\chi = 2 - 2g" /> で、種数は位相不変量である（Theorem 3.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
