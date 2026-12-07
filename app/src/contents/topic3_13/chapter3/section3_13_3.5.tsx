import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function JordanCurveTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">平面の単純閉曲線は、平面を内側と外側に分けます。当たり前に見えますが、曲線がどれほど複雑でもよいので、証明は自明ではありません。本節では、円周の基本群とブラウワーの不動点定理を使って、このジョルダン曲線定理を証明します。以下、平面 <InlineMath math="\mathbb{R}^2" /> を複素平面 <InlineMath math="\mathbb{C}" /> と同一視します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弧は平面を分けない</h2>
            <p className="leading-relaxed">まず、言葉を定めます。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (弧と単純閉曲線)">
                <p>閉区間 <InlineMath math="[0, 1]" /> と同相な平面の部分集合を<b>弧（単純弧、arc）</b>、円周 <InlineMath math="S^1" /> と同相な部分集合を<b>単純閉曲線（ジョルダン曲線、Jordan curve）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (複雑な単純閉曲線)">
                <p>円周や多角形の周は単純閉曲線である。コッホ雪片の境界も単純閉曲線で、どの点でも接線をもたず、長さは無限大である。</p>
            </ContentBox>
            <p className="leading-relaxed">指数写像 <InlineMath math="\exp \colon \mathbb{C} \to \mathbb{C} \setminus \{ 0 \}" /> は被覆写像なので、区間や円板からの連続写像は持ち上げられます。これを使うと、次の判定法が得られます。</p>

            <ContentBox type="lemma" title="Lemma 3.5-1 (有界な成分と対数)">
                <p><InlineMath math="K \subset \mathbb{C}" /> をコンパクト集合、<InlineMath math="U" /> を <InlineMath math="\mathbb{C} \setminus K" /> の有界な連結成分とし、<InlineMath math="a \in U" />、<InlineMath math="b \notin \bar{U}" /> とする。このとき、<InlineMath math="K" /> 上で次を満たす連続関数 <InlineMath math="g" /> は存在しない。</p>
                <BlockMath math="\frac{z - a}{z - b} = e^{g(z)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>そのような <InlineMath math="g" /> があるとする。ティーツェの拡張定理により、<InlineMath math="g" /> を <InlineMath math="\mathbb{C}" /> 上の連続関数 <InlineMath math="G" /> に拡張する。<InlineMath math="z \in \bar{U}" /> では <InlineMath math="h(z) = (z - b) e^{G(z)}" />、<InlineMath math="z \notin U" /> では <InlineMath math="h(z) = z - a" /> と定める。<InlineMath math="\partial U \subset K" /> 上で2つの式は一致するので、<InlineMath math="h" /> は連続である。<InlineMath math="b \notin \bar{U}" />、<InlineMath math="a \in U" /> なので、<InlineMath math="h" /> は <InlineMath math="0" /> にならない。</p>
                <p><InlineMath math="\bar{U}" /> を内部に含む大きな円板 <InlineMath math="D" /> をとる。<InlineMath math="h" /> は <InlineMath math="D" /> 全体で連続で <InlineMath math="0" /> にならないので、持ち上げ性質により <InlineMath math="\partial D" /> 上で連続な対数をもつ。一方 <InlineMath math="\partial D" /> 上では <InlineMath math="h = z - a" /> で、その回転数は <InlineMath math="1" /> である。これは矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">弧はその上で「穴」をもたないので、対数がいつでもとれます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-1 (弧の補集合は連結)">
                <p><InlineMath math="A" /> が弧ならば、<InlineMath math="\mathbb{C} \setminus A" /> は連結である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> はコンパクトなので、<InlineMath math="\mathbb{C} \setminus A" /> の非有界な成分は1つだけである。有界な成分 <InlineMath math="U" /> があるとし、<InlineMath math="a \in U" /> と非有界な成分の点 <InlineMath math="b" /> をとる。<InlineMath math="b \notin \bar{U}" /> である。<InlineMath math="A" /> は <InlineMath math="[0, 1]" /> と同相なので、持ち上げ性質により、<InlineMath math="A" /> 上の <InlineMath math="0" /> にならない関数 <InlineMath math="(z - a)/(z - b)" /> は連続な対数をもつ。これは Lemma 3.5-1 に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次の系は、閉曲線で分けられる各領域が、曲線全体に接していることを示します。</p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (成分の境界)">
                <p><InlineMath math="J" /> が単純閉曲線で <InlineMath math="\mathbb{C} \setminus J" /> が連結でないならば、どの連結成分 <InlineMath math="U" /> の境界も <InlineMath math="J" /> 全体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial U \subset J" /> である。<InlineMath math="\partial U \neq J" /> ならば、<InlineMath math="\partial U" /> は <InlineMath math="J" /> に含まれるある弧 <InlineMath math="A" /> に含まれる。<InlineMath math="x \in U" /> と別の成分の点 <InlineMath math="y" /> をとる。Theorem 3.5-1 より、<InlineMath math="A" /> を避けて <InlineMath math="x" /> と <InlineMath math="y" /> を結ぶ道がある。この道は <InlineMath math="U" /> から出るので <InlineMath math="\partial U" /> を通る。これは <InlineMath math="A" /> を避けることに反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交差の補題</h2>
            <p className="leading-relaxed">次の補題も直感的には明らかですが、証明には不動点定理が必要です。</p>

            <ContentBox type="lemma" title="Lemma 3.5-2 (長方形の中の2つの道)">
                <p>長方形 <InlineMath math="E = [a_1, a_2] \times [c_1, c_2]" /> の中の道 <InlineMath math="h, v \colon [-1, 1] \to E" /> で、<InlineMath math="h" /> は左の辺から右の辺へ、<InlineMath math="v" /> は下の辺から上の辺へ達するとする。このとき <InlineMath math="h" /> と <InlineMath math="v" /> の像は交わる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>交わらないとすると、次の値は常に正である。</p>
                <BlockMath math="M(s, t) = \max \bigl( |h_1(s) - v_1(t)|, |h_2(s) - v_2(t)| \bigr)" />
                <p>写像 <InlineMath math="F \colon [-1,1]^2 \to [-1,1]^2" /> を次で定める。</p>
                <BlockMath math="F(s,t) = \Bigl( \frac{v_1(t) - h_1(s)}{M}, \frac{h_2(s) - v_2(t)}{M} \Bigr)" />
                <p><InlineMath math="F" /> の値は正方形の周にある。正方形は円板と同相なので、ブラウワーの不動点定理より不動点 <InlineMath math="(s_0, t_0)" /> があり、周上にある。<InlineMath math="s_0 = -1" /> ならば <InlineMath math="h_1 = a_1" /> より第1成分は <InlineMath math="0" /> 以上となり、<InlineMath math="-1" /> に等しくない。<InlineMath math="s_0 = 1" />、<InlineMath math="t_0 = \pm 1" /> の場合も同様に、成分の符号が合わない。これは矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで準備が整いました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ジョルダン曲線定理</h2>
            <p className="leading-relaxed">曲線の中で最も離れた2点を使って、長方形の枠にはめ込みます。</p>

            <ContentBox type="theorem" title="Theorem 3.5-2 (ジョルダン曲線定理)">
                <p><InlineMath math="J" /> を単純閉曲線とする。<InlineMath math="\mathbb{C} \setminus J" /> はちょうど2つの連結成分をもつ。一方は有界、他方は非有界で、どちらの境界も <InlineMath math="J" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="J" /> の2点で距離が最大のものを、座標変換して <InlineMath math="a = (-1, 0)" />、<InlineMath math="b = (1, 0)" /> とする。長方形 <InlineMath math="E = [-1, 1] \times [-2, 2]" /> は <InlineMath math="J" /> を含み、<InlineMath math="J" /> が <InlineMath math="\partial E" /> と交わるのは <InlineMath math="a, b" /> だけである。<InlineMath math="n = (0, 2)" />、<InlineMath math="s = (0, -2)" /> とする。<InlineMath math="J" /> は <InlineMath math="a, b" /> で2つの弧に分かれる。</p>
                <p>線分 <InlineMath math="ns" /> は Lemma 3.5-2 より <InlineMath math="J" /> と交わる。交点で最も上のものを <InlineMath math="l" /> とし、<InlineMath math="l" /> を含む弧を <InlineMath math="J_1" />、他方を <InlineMath math="J_2" /> とする。<InlineMath math="J_1" /> と <InlineMath math="ns" /> の交点で最も下のものを <InlineMath math="m" /> とする。線分 <InlineMath math="ms" /> は <InlineMath math="J_2" /> と交わる。交わらなければ、<InlineMath math="n \to l" />、<InlineMath math="J_1" /> 上を <InlineMath math="l \to m" />、<InlineMath math="m \to s" /> という道が <InlineMath math="J_2" /> を避け、Lemma 3.5-2 に反する。<InlineMath math="J_2" /> と <InlineMath math="ms" /> の交点で最も上を <InlineMath math="p" />、最も下を <InlineMath math="q" /> とし、線分 <InlineMath math="mp" /> の中点を <InlineMath math="z_0" /> とする。</p>
                <p><InlineMath math="z_0" /> を含む成分 <InlineMath math="U" /> が有界であることを示す。非有界なら、<InlineMath math="z_0" /> から <InlineMath math="J" /> を避けて <InlineMath math="E" /> の外へ出る道があり、<InlineMath math="\partial E" /> に初めて達する点を <InlineMath math="w" /> とする。<InlineMath math="w" /> が下半分にあれば、<InlineMath math="n \to l \to m \to z_0 \to w" /> と進み、<InlineMath math="\partial E" /> に沿って <InlineMath math="s" /> へ行く道が <InlineMath math="J_2" /> を避ける。<InlineMath math="w" /> が上半分にあれば、<InlineMath math="n" /> から <InlineMath math="\partial E" /> に沿って <InlineMath math="w" /> へ行き、<InlineMath math="w \to z_0 \to p \to q \to s" /> と進む道が <InlineMath math="J_1" /> を避ける。どちらも Lemma 3.5-2 に反する。</p>
                <p>よって有界な成分があり、非有界な成分と合わせて2つ以上ある。有界な成分が別にもう1つ <InlineMath math="W" /> あるとする。<InlineMath math="W \subset E" /> である。道 <InlineMath math="\gamma" /> を <InlineMath math="n \to l \to m \to p \to q \to s" />（<InlineMath math="l m" /> は <InlineMath math="J_1" />、<InlineMath math="pq" /> は <InlineMath math="J_2" /> に沿う）とする。<InlineMath math="\gamma" /> は <InlineMath math="W" /> と交わらず、<InlineMath math="a, b" /> を通らない。Corollary 3.5-1 より <InlineMath math="\partial W = J" /> なので、<InlineMath math="a, b" /> の近くの <InlineMath math="W" /> の点 <InlineMath math="a', b'" /> をとれる。線分 <InlineMath math="a a'" />、<InlineMath math="W" /> 内の道、線分 <InlineMath math="b' b" /> をつなぐと、<InlineMath math="a" /> から <InlineMath math="b" /> への道で <InlineMath math="\gamma" /> と交わらないものができる。これは Lemma 3.5-2 に反する。境界の主張は Corollary 3.5-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">有界な成分を<b>内部</b>、非有界な成分を<b>外部</b>といいます。</p>

            <ContentBox type="example" title="Example 3.5-2 (曲面では成り立たない)">
                <p>トーラス <InlineMath math="S^1 \times S^1" /> 上の単純閉曲線 <InlineMath math="S^1 \times \{ 1 \}" /> の補集合は、<InlineMath math="S^1 \times (S^1 \setminus \{1\})" /> と同じで連結である。定理は平面と球面に特有の性質である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="定理の歴史と高次元化">
                <p>ジョルダンは1887年にこの定理を述べ、厳密な証明はヴェブレンが1905年に与えました。ここで示した不動点定理を使う方法は、前原濶によるものです。内部が円板と同相であること（シェーンフリースの定理）も平面では成り立ちますが、3次元の球面については反例（アレクサンダーの角付き球面）があります。高次元の版は、ホモロジー群で証明します（4-9 代数的トポロジー）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>弧の補集合は連結である。</li>
                    <li>長方形を左右に横切る道と上下に横切る道は、必ず交わる。</li>
                    <li>単純閉曲線は、平面を有界な内部と非有界な外部の2つに分ける。</li>
                    <li>内部と外部の境界は、どちらも曲線全体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
