import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_3_1, Fig2_3_2, Fig2_3_3, Fig2_3_4 } from '../figures/Figures';

export default function CatalanInterpretations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、カタラン数 <InlineMath math="C_n" /> を漸化式で定義し、母関数を使って公式 <InlineMath math="C_n = \binom{2n}{n}/(n+1)" /> を導きました。しかし、カタラン数が何を数えているのかは、まだ見ていません。</p>

            <p className="leading-relaxed">カタラン数の特徴は、見た目のまったく異なる多くの対象を数えることです。この節では、括弧の正しいつけ方、対角線を越えない格子上の道、二分木、凸多角形の三角形分割の4つを扱います。どれも「全体を最初の部分と残りの部分に分け、それぞれが同じ種類の小さな対象になる」という構造をもち、そこからカタラン数の漸化式が出てきます。</p>

            <p className="leading-relaxed">格子上の道については、漸化式を経由せずに、道を折り返す巧妙な全単射で公式を直接導く方法も紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">括弧の対応と単調格子路</h2>

            <p className="leading-relaxed">式 <InlineMath math="a - b - c - d" /> の計算順序を括弧で指定するような場面では、開き括弧と閉じ括弧が正しく対応している必要があります。その条件を、括弧の列として定式化します。</p>

            <ContentBox type="definition" title="Definition 2.3-1 (正しい括弧列とディック経路)">
                <p>「(」と「)」をそれぞれ <InlineMath math="n" /> 個ずつ並べた長さ <InlineMath math="2n" /> の列で、どの先頭部分でも「(」の個数が「)」の個数以上であるものを、<b>正しい括弧列（balanced parentheses）</b>という。</p>
                <p className="mt-2">平面の格子点 <InlineMath math="(0,0)" /> から <InlineMath math="(n,n)" /> まで、右へ1進む歩み <InlineMath math="\mathrm{E}" /> と上へ1進む歩み <InlineMath math="\mathrm{N}" /> だけでたどる道を <b>単調格子路（monotone lattice path）</b>という。そのうち、通る点がすべて <InlineMath math="y \le x" /> をみたす（対角線より上に出ない）ものを <b>ディック経路（Dyck path）</b>という。「(」を <InlineMath math="\mathrm{E}" />、「)」を <InlineMath math="\mathrm{N}" /> に置き換えると、正しい括弧列とディック経路は1対1に対応する。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.3-1 (<InlineMath math="n = 3" /> の場合)</span>}>
                <p><InlineMath math="n = 3" /> の正しい括弧列は次の5個である。</p>
                <BlockMath math="\text{((()))},\ \ \text{(()())},\ \ \text{(())()},\ \ \text{()(())},\ \ \text{()()()}" />
                <p>たとえば <InlineMath math="\text{(()())}" /> は、歩みの列 <InlineMath math="\mathrm{EENENN}" /> のディック経路に対応する。</p>
            </ContentBox>

            <Figure label="Figure 2.3-1" caption={<>Example 2.3-1 の5個の括弧列に対応する、<InlineMath math="(0,0)" /> から <InlineMath math="(3,3)" /> までのディック経路。点線は対角線 <InlineMath math="y = x" /></>}>
                <Fig2_3_1 />
            </Figure>

            <p className="leading-relaxed">図の5本の道は、どれも対角線より上に出ません。この個数が一般にカタラン数になることを示します。証明の鍵は、最初の開き括弧に対応する閉じ括弧の位置で、列を2つに分けることです。</p>

            <ContentBox type="theorem" title="Theorem 2.3-1 (正しい括弧列の個数)">
                <p>長さ <InlineMath math="2n" /> の正しい括弧列（ディック経路）の個数は <InlineMath math="C_n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>個数を <InlineMath math="D_n" /> とする。空の列だけがあるので <InlineMath math="D_0 = 1" /> である。長さ <InlineMath math="2(n+1)" /> の正しい括弧列 <InlineMath math="w" /> は「(」で始まる。先頭から数えて、「(」と「)」の個数が初めて等しくなる位置を <InlineMath math="2k + 2" /> とすると、<InlineMath math="w" /> は次の形に一意に書ける。</p>
                <BlockMath math="w = \text{(}\,u\,\text{)}\,v" />
                <p>ここで <InlineMath math="u" /> は長さ <InlineMath math="2k" />、<InlineMath math="v" /> は長さ <InlineMath math="2(n-k)" /> である。位置 <InlineMath math="2k+2" /> より前では「(」が真に多いので、<InlineMath math="u" /> のどの先頭部分でも「(」は「)」以上あり、<InlineMath math="u" /> は正しい括弧列である。<InlineMath math="v" /> の先頭部分は、<InlineMath math="w" /> の先頭部分から個数の等しい部分 <InlineMath math="\text{(}u\text{)}" /> を除いたものなので、<InlineMath math="v" /> も正しい括弧列である。</p>
                <p className="mt-2">逆に、正しい括弧列 <InlineMath math="u, v" /> から作った <InlineMath math="\text{(}u\text{)}v" /> は正しい括弧列で、個数が初めて等しくなる位置は <InlineMath math="2k + 2" /> である。よって <InlineMath math="\displaystyle D_{n+1} = \sum_{k=0}^{n}D_k D_{n-k}" /> であり、<InlineMath math="D_n" /> はカタラン数と同じ初期値と漸化式をみたすので、<InlineMath math="D_n = C_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、格子路を数える別の方法を示します。<InlineMath math="(0,0)" /> から <InlineMath math="(n,n)" /> への単調格子路は全部で <InlineMath math="\binom{2n}{n}" /> 本あります（<InlineMath math="2n" /> 歩のうち <InlineMath math="\mathrm{E}" /> の位置を選ぶ）。そこから、対角線より上に出てしまう「悪い道」の本数を引けばよいのです。悪い道は、折り返しによって別の終点への道と1対1に対応します。この方法を鏡像原理（reflection principle）といいます。</p>

            <ContentBox type="theorem" title="Theorem 2.3-2 (鏡像原理による公式)">
                <p>ディック経路の個数は、次で与えられる。</p>
                <BlockMath math="\binom{2n}{n} - \binom{2n}{n+1} = \frac{1}{n+1}\binom{2n}{n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ディック経路でない単調格子路を悪い道と呼ぶ。悪い道は、どこかで <InlineMath math="y > x" /> の点を通るので、直線 <InlineMath math="y = x + 1" /> 上の点を通る。最初に通るその点を <InlineMath math="P" /> とし、<InlineMath math="P" /> より後の部分を直線 <InlineMath math="y = x + 1" /> に関して折り返す（<InlineMath math="\mathrm{E}" /> と <InlineMath math="\mathrm{N}" /> を入れ替える）。終点 <InlineMath math="(n, n)" /> は <InlineMath math="(n - 1, n + 1)" /> に移るので、<InlineMath math="(0,0)" /> から <InlineMath math="(n-1, n+1)" /> への単調格子路が得られる。</p>
                <p className="mt-2">逆に、<InlineMath math="(0,0)" /> から <InlineMath math="(n-1, n+1)" /> への単調格子路は、終点が直線 <InlineMath math="y = x + 1" /> 上にあり始点がその下にあるので、必ずこの直線上の点を通る。最初に通る点より後を折り返すと悪い道に戻り、2つの操作は互いに逆である。よって悪い道は <InlineMath math="\binom{2n}{n-1} = \binom{2n}{n+1}" /> 本ある。</p>
                <p className="mt-2">最後の等号は、<InlineMath math="\binom{2n}{n+1} = \dfrac{n}{n+1}\dbinom{2n}{n}" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">折り返しによる対応で、悪い道を数える問題が、普通の単調格子路を数える問題に変わりました。<InlineMath math="n = 3" /> で確かめます。</p>

            <ContentBox type="example" title={<span>Example 2.3-2 (<InlineMath math="n = 3" /> の場合)</span>}>
                <p>単調格子路は <InlineMath math="\binom{6}{3} = 20" /> 本、悪い道は <InlineMath math="\binom{6}{4} = 15" /> 本なので、ディック経路は <InlineMath math="20 - 15 = 5" /> 本である。たとえば悪い道 <InlineMath math="\mathrm{ENNEEN}" /> は、3歩目の後の点 <InlineMath math="P = (1, 2)" /> で初めて直線 <InlineMath math="y = x + 1" /> に触れる。残りの <InlineMath math="\mathrm{EEN}" /> を <InlineMath math="\mathrm{NNE}" /> に変えると、<InlineMath math="(2, 4)" /> で終わる道 <InlineMath math="\mathrm{ENNNNE}" /> になる。</p>
            </ContentBox>

            <Figure label="Figure 2.3-2" caption={<>Example 2.3-2 の悪い道 <InlineMath math="\mathrm{ENNEEN}" />（青）と、<InlineMath math="P = (1,2)" /> より後を直線 <InlineMath math="y = x + 1" /> で折り返した道（赤、終点 <InlineMath math="(2,4)" />）</>}>
                <Fig2_3_2 />
            </Figure>

            <p className="leading-relaxed">図で、折り返した部分の各歩みは、もとの歩みを直線 <InlineMath math="y = x + 1" /> に関して鏡に映したものです。鏡像原理は、確率論でランダムウォークが壁に当たる確率を計算するときにも使われます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二分木と多角形の三角形分割</h2>

            <p className="leading-relaxed">計算機科学で、データを左右に振り分けて格納するのに使う二分木も、カタラン数で数えられます。二分木は、自分自身を部品として含む形で定義されます。</p>

            <ContentBox type="definition" title="Definition 2.3-2 (二分木)">
                <p><b>二分木（binary tree）</b>を次のように帰納的に定める。空の木は二分木である。二分木 <InlineMath math="L, R" /> の組に対して、1つの頂点（<b>根（root）</b>）の左に <InlineMath math="L" />、右に <InlineMath math="R" /> をぶら下げたものも二分木である。<InlineMath math="L" /> と <InlineMath math="R" /> を根の左部分木・右部分木といい、左右は区別する。頂点の個数は、根の1個と <InlineMath math="L, R" /> の頂点の個数の和である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-3 (頂点3個の二分木)">
                <p>頂点3個の二分木は5個ある。根の左右の部分木の頂点数が <InlineMath math="(2, 0)" /> のもの2個、<InlineMath math="(1, 1)" /> のもの1個、<InlineMath math="(0, 2)" /> のもの2個である。頂点2個の二分木は、根の左に1個つけたものと右に1個つけたものの2個である。</p>
            </ContentBox>

            <Figure label="Figure 2.3-3" caption={<>Example 2.3-3 の頂点3個の二分木5個。左から、根の左右の部分木の頂点数が <InlineMath math="(2,0), (2,0), (1,1), (0,2), (0,2)" /></>}>
                <Fig2_3_3 />
            </Figure>

            <p className="leading-relaxed">図の分類は、根の左部分木の頂点数による分類です。これがそのままカタラン数の漸化式になります。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (二分木の個数)">
                <p>頂点 <InlineMath math="n" /> 個の二分木の個数は <InlineMath math="C_n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>個数を <InlineMath math="b_n" /> とすると、空の木だけなので <InlineMath math="b_0 = 1" /> である。頂点 <InlineMath math="n + 1" /> 個の二分木は、左部分木の頂点数 <InlineMath math="k" />（<InlineMath math="0 \le k \le n" />）と、頂点 <InlineMath math="k" /> 個の左部分木、頂点 <InlineMath math="n - k" /> 個の右部分木の組で一意に決まる。よって <InlineMath math="\displaystyle b_{n+1} = \sum_{k=0}^{n}b_k b_{n-k}" /> であり、カタラン数と同じ初期値と漸化式をみたすので <InlineMath math="b_n = C_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、幾何的な解釈を見ます。カタラン数の名前のもとになったカタランや、それ以前のオイラーが調べたのは、凸多角形を対角線で三角形に分ける方法の数でした。</p>

            <ContentBox type="definition" title="Definition 2.3-3 (凸多角形の三角形分割)">
                <p>凸多角形に、内部で互いに交わらない対角線を何本か引いて、多角形をすべて三角形に分けたものを <b>三角形分割（triangulation）</b>という。凸 <InlineMath math="(n+2)" /> 角形の三角形分割では、対角線は <InlineMath math="n - 1" /> 本、三角形は <InlineMath math="n" /> 個になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-4 (五角形の三角形分割)">
                <p>凸五角形（<InlineMath math="n = 3" />）では、対角線を2本引く。2本の対角線は1つの頂点を共有しなければ交わってしまうので、三角形分割は「1つの頂点から出る2本の対角線」で決まり、頂点の選び方の5通りある。</p>
            </ContentBox>

            <Figure label="Figure 2.3-4" caption={<>Example 2.3-4 の凸五角形の三角形分割5通り。どれも1つの頂点から2本の対角線を引いたもの</>}>
                <Fig2_3_4 />
            </Figure>

            <p className="leading-relaxed">図の5通りは、<InlineMath math="C_3 = 5" /> と一致します。一般の場合は、1本の辺に注目して、その辺を含む三角形で分類します。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (三角形分割の個数)">
                <p><InlineMath math="n \ge 1" /> のとき、凸 <InlineMath math="(n+2)" /> 角形の三角形分割の個数は <InlineMath math="C_n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>凸 <InlineMath math="(n+2)" /> 角形の三角形分割の個数を <InlineMath math="t_n" /> とし、便宜上 <InlineMath math="t_0 = 1" />（「2角形」すなわち1本の線分には分割が1通り）とする。頂点を順に <InlineMath math="0, 1, \ldots, n+1" /> とし、辺 <InlineMath math="\{0, n+1\}" /> に注目する。三角形分割の三角形のうち、この辺を1辺とするものはちょうど1つある（辺の中点の近くの内部の点を含む三角形）。その第3の頂点を <InlineMath math="k + 1" />（<InlineMath math="0 \le k \le n-1" />）とする。</p>
                <p className="mt-2">この三角形は、多角形を、頂点 <InlineMath math="0, 1, \ldots, k+1" /> の <InlineMath math="(k+2)" /> 角形と、頂点 <InlineMath math="k+1, \ldots, n+1" /> の <InlineMath math="(n - k + 1)" /> 角形に分ける（<InlineMath math="k = 0" /> や <InlineMath math="k = n-1" /> では一方は線分である）。残りの対角線は、この2つの部分のどちらかの三角形分割をなし、逆に2つの部分の三角形分割を任意に選んで組み合わせると、全体の三角形分割になる。よって次を得る。</p>
                <BlockMath math="t_n = \sum_{k=0}^{n-1}t_k\,t_{n-1-k}" />
                <p>これはカタラン数の漸化式と同じで、<InlineMath math="t_0 = C_0" /> なので <InlineMath math="t_n = C_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この節では4つの対象がカタラン数で数えられることを見ましたが、それはごく一部にすぎません。</p>

            <ContentBox type="remark" title="200を超える解釈">
                <p>スタンレーは著書『Catalan Numbers』（2015年）で、カタラン数が数える対象を200以上集めています。ここで扱った4つのほかにも、<InlineMath math="1, \ldots, n" /> の順列のうち「<InlineMath math="231" /> の形の部分列を含まないもの」の個数、円周上の <InlineMath math="2n" /> 点を交わらない弦で結ぶ方法の数などがあります。新しい対象がカタラン数で数えられるかを調べるには、本節のように漸化式を導くか、既知の対象との全単射を作るのが定石です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、括弧列、ディック経路、二分木、三角形分割がどれもカタラン数で数えられることを、共通の漸化式と、鏡像原理による全単射で示しました。ここまでの母関数は、ラベルのない対象を数える通常型でした。次の節では、ラベルのついた対象に適した指数型母関数を導入します。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正しい括弧列とディック経路は対応し、最初の対応する括弧で分けるとカタラン数の漸化式が出る</li>
                    <li>鏡像原理により、ディック経路の個数は <InlineMath math="\binom{2n}{n} - \binom{2n}{n+1}" /> と直接求まる</li>
                    <li>頂点 <InlineMath math="n" /> 個の二分木は、根の左右に分けて <InlineMath math="C_n" /> 個ある</li>
                    <li>凸 <InlineMath math="(n+2)" /> 角形の三角形分割は、1辺を含む三角形で分けて <InlineMath math="C_n" /> 通りある</li>
                </ul>
            </ContentBox>
        </section>
    );
}
