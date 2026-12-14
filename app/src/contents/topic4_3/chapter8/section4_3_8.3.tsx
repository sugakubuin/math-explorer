import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EllipticCurvesAndNumberTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">係数が有理数の楕円曲線では、座標が有理数の点を調べることが数論の大きな主題になります。本節では、基本定理を紹介します。証明の多くは代数的整数論の準備を必要とするので、概略にとどめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">まず、有理点の全体が、直線を使った加法で閉じていることが出発点です。係数が有理数なら、有理点2つを通る直線との3つ目の交点も有理点になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">有理点の群</h2>

            <ContentBox type="definition" title="Definition 8.3-1 (有理点の群)">
                <p><InlineMath math="a, b \in \mathbb{Q}" />、<InlineMath math="4a^3 + 27b^2 \ne 0" /> の楕円曲線 <InlineMath math="E : y^2 = x^3 + ax + b" /> に対し、座標が有理数の点と <InlineMath math="O" /> の全体を <InlineMath math="E(\mathbb{Q})" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (有理点の例)">
                <p><InlineMath math="y^2 = x^3 - 25x" /> は、<InlineMath math="(0, 0), (\pm5, 0)" /> と <InlineMath math="(-4, 6)" /> を有理点にもつ。点の加法は有理数係数の式なので、<InlineMath math="E(\mathbb{Q})" /> は群になる。</p>
            </ContentBox>
            <p className="leading-relaxed">直線と曲線の交点を使えば、2つの有理点から新しい有理点が作れます。次の定理は、有限個の点からすべてが作れることを述べます。</p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (モーデルの定理)">
                <p><InlineMath math="E(\mathbb{Q})" /> は有限生成アーベル群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。第1に、<InlineMath math="E(\mathbb{Q})/2E(\mathbb{Q})" /> が有限であることを、3次式の分解体の整数論（類数と単数の有限性）を使って示す。第2に、点の座標の分子と分母の大きさを測る<b>高さ</b>を定義する。高さは2倍するとほぼ4倍になり、高さが一定以下の点は有限個である。剰余類の代表を引いて2で割る操作をくり返すと高さが下がるので、代表と高さの小さい点で群全体が生成される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限生成アーベル群の形は、次の構造定理で決まります。</p>

            <ContentBox type="lemma" title="Lemma 8.3-1 (有限生成アーベル群の構造)">
                <p>有限生成アーベル群 <InlineMath math="A" /> に対し、整数 <InlineMath math="r \ge 0" /> と有限アーベル群 <InlineMath math="T" /> があって次が成り立つ。</p>
                <BlockMath math="A \cong \mathbb{Z}^r \oplus T" />
                <p>さらに <InlineMath math="r" /> と <InlineMath math="T" /> の同型類は <InlineMath math="A" /> だけで決まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。<InlineMath math="n" /> 個の生成元から全射 <InlineMath math="\mathbb{Z}^n \to A" /> が定まり、その核は有限個の元で生成される。生成元を並べた整数行列は、行と列の整数基本変形（ユークリッドの互除法）で対角行列にできる。したがって <InlineMath math="A" /> は <InlineMath math="\mathbb{Z}/d_i\mathbb{Z}" /> の形の群と <InlineMath math="\mathbb{Z}" /> の直和になる。<InlineMath math="T" /> は有限位数の元の全体なので <InlineMath math="A" /> から定まり、<InlineMath math="r" /> は <InlineMath math="A/T \cong \mathbb{Z}^r" /> の階数として定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって <InlineMath math="E(\mathbb{Q}) \cong \mathbb{Z}^r \oplus T" />（<InlineMath math="T" /> は有限群）と分解します。<InlineMath math="r" /> を<b>階数</b>、<InlineMath math="T" /> を<b>ねじれ部分群</b>といいます。</p>

            <ContentBox type="theorem" title="Theorem 8.3-2 (ナゲル＝ルッツの定理)">
                <p><InlineMath math="a, b" /> が整数で、<InlineMath math="(x, y) \in E(\mathbb{Q})" /> の位数が有限なら、<InlineMath math="x, y" /> は整数である。さらに <InlineMath math="y = 0" /> であるか、<InlineMath math="y^2" /> は <InlineMath math="4a^3 + 27b^2" /> を割り切る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。素数 <InlineMath math="p" /> を分母にもつ点の全体は部分群をなし、<InlineMath math="p" /> 進的な局所座標を調べると、<InlineMath math="0" /> でない有限位数の元をもたない。よって有限位数の点の座標は整数である。<InlineMath math="2P" /> の座標も整数であることを2倍公式に当てはめると、<InlineMath math="y^2" /> に関する整除の条件が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、点の位数が無限であることの判定に使えます。</p>

            <ContentBox type="example" title="Example 8.3-2 (無限位数の点)">
                <p><InlineMath math="y^2 = x^3 - 25x" /> の点 <InlineMath math="(-4, 6)" /> では、<InlineMath math="4(-25)^3 = -62500" /> は <InlineMath math="36" /> で割り切れない。よって位数は無限で、階数は <InlineMath math="1" /> 以上である。この曲線は、面積が <InlineMath math="5" /> の有理数辺の直角三角形の存在と対応する。</p>
            </ContentBox>
            <p className="leading-relaxed">ねじれ部分群の可能性は、完全に決定されています。</p>

            <ContentBox type="theorem" title="Theorem 8.3-3 (メイザーの定理)">
                <p><InlineMath math="E(\mathbb{Q})" /> のねじれ部分群は、<InlineMath math="\mathbb{Z}/N\mathbb{Z}" />（<InlineMath math="N \le 10" /> または <InlineMath math="N = 12" />）か、<InlineMath math="\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2N\mathbb{Z}" />（<InlineMath math="N \le 4" />）のいずれかである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。位数 <InlineMath math="N" /> の有理点をもつ曲線は、モジュラー曲線と呼ばれる代数曲線の有理点に対応する。メイザーは、モジュラー曲線のヤコビ多様体を詳しく調べ、上に挙げた以外の <InlineMath math="N" /> ではこの曲線に意味のある有理点がないことを示した。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">有限の場合の点は、上の定理で具体的に絞り込めます。一方で、階数を求める手順で、必ず停止することが証明されたものは知られていません。無限位数の部分の理解は、現在も中心的な問題です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">有限体への還元と L 関数</h2>
            <p className="leading-relaxed">方程式を素数 <InlineMath math="p" /> で割った余りで考えると、点の個数が数えられます。</p>

            <ContentBox type="theorem" title="Theorem 8.3-4 (ハッセの定理)">
                <p><InlineMath math="p \nmid 6(4a^3 + 27b^2)" /> とし、<InlineMath math="N_p" /> を <InlineMath math="\mathbb{F}_p" /> 上の点の個数（<InlineMath math="O" /> を含む）、<InlineMath math="a_p = p + 1 - N_p" /> とすると、次が成り立つ。</p>
                <BlockMath math="|a_p| \le 2\sqrt{p}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。座標を <InlineMath math="p" /> 乗する写像（フロベニウス写像）<InlineMath math="\phi" /> は曲線の自己準同型で、<InlineMath math="\mathbb{F}_p" /> 上の点は <InlineMath math="1 - \phi" /> の核である。自己準同型の次数は2次形式で、非負である。<InlineMath math="\deg(m - n\phi) = m^2 - a_pmn + pn^2 \ge 0" /> がすべての整数で成り立つことから、判別式 <InlineMath math="a_p^2 - 4p \le 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">点の個数の情報は、1つの関数にまとめられます。</p>

            <ContentBox type="definition" title="Definition 8.3-2 (楕円曲線の L 関数)">
                <p>ハッセの定理の <InlineMath math="a_p" /> を使い、<InlineMath math="\mathrm{Re}\,s > 3/2" /> で次の積を考える。</p>
                <BlockMath math="L(E, s) = \prod_p\bigl(1 - a_pp^{-s} + p^{1-2s}\bigr)^{-1}" />
                <p>曲線の還元が特異になる素数の因子は、別の簡単な形に置き換える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-3 (点の数え上げ)">
                <p><InlineMath math="y^2 = x^3 - x" /> を <InlineMath math="p = 5" /> で考えると、点は <InlineMath math="O" />、<InlineMath math="(0,0), (1,0), (4,0)" /> と <InlineMath math="x = 2, 3" /> の各2点の計 <InlineMath math="8" /> 点である。<InlineMath math="a_5 = -2" /> で、<InlineMath math="|a_5| \le 2\sqrt5" /> を満たす。</p>
            </ContentBox>
            <p className="leading-relaxed">この関数が複素平面全体に延びることは、深い定理です。</p>

            <ContentBox type="theorem" title="Theorem 8.3-5 (モジュラー性定理)">
                <p><InlineMath math="\mathbb{Q}" /> 上の楕円曲線の <InlineMath math="L(E, s)" /> は、ある重さ <InlineMath math="2" /> のモジュラー形式の <InlineMath math="L" /> 関数に等しい。とくに <InlineMath math="L(E, s)" /> は全平面に正則に延び、関数等式を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。ワイルズとテイラーは、等分点のガロア表現がモジュラー形式から来ることを、表現の変形の理論を使って半安定な場合に示した。ブルイユ、コンラッド、ダイアモンド、テイラーがすべての場合に拡張した。関数等式はモジュラー形式の変換則から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">局所的な点の数という情報を素数全体で集めると、曲線の大域的な性質が見えてくると考えられています。解析的な関数の性質と有理点の個数を結ぶ予想は、その代表です。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="BSD 予想">
                <p>バーチとスウィンナートン＝ダイアーは、<InlineMath math="L(E, s)" /> の <InlineMath math="s = 1" /> での零点の位数が階数 <InlineMath math="r" /> に等しいと予想しました。有理点という大域的な情報が、素数ごとの点の個数から読み取れるという主張です。部分的な結果はありますが、一般には未解決で、ミレニアム懸賞問題の1つです。整数論の準備は整数論、<InlineMath math="L" /> 関数の解析は解析的数論で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有理点の全体 <InlineMath math="E(\mathbb{Q})" /> は有限生成アーベル群である（Definition 8.3-1、Theorem 8.3-1）。</li>
                    <li>ねじれ点は整数点で、群の型は限られる（Theorem 8.3-2、Theorem 8.3-3）。</li>
                    <li>有限体上の点の個数は <InlineMath math="L" /> 関数にまとめられる（Theorem 8.3-4、Definition 8.3-2、Theorem 8.3-5）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
